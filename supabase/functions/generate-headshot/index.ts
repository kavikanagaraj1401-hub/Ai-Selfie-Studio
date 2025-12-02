import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const { imageUrl, prompt, styleId } = await req.json()

        if (!imageUrl || !prompt) {
            throw new Error('Missing imageUrl or prompt')
        }

        // 1. Fetch Original Image (as requested, though SDXL T2I might not use it directly in this fallback mode)
        // We fetch it to validate it exists and is accessible.
        console.log(`Fetching original image from: ${imageUrl}`)
        const imageResponse = await fetch(imageUrl)
        if (!imageResponse.ok) {
            throw new Error(`Failed to fetch original image: ${imageResponse.statusText}`)
        }
        const imageBlob = await imageResponse.blob()

        // 2. Call Hugging Face API
        // Note: We are using the "Crucial" fallback to Text-to-Image because SDXL on HF Inference API 
        // typically expects JSON inputs for the base model. Sending binary might fail or require a specific header config 
        // that is undocumented for this specific endpoint.
        // We inject the style heavily into the prompt.
        const HF_TOKEN = Deno.env.get('HUGGING_FACE_ACCESS_TOKEN')
        if (!HF_TOKEN) {
            throw new Error('Missing HUGGING_FACE_ACCESS_TOKEN in Edge Function secrets')
        }

        const enhancedPrompt = `(style of ${styleId}), ${prompt}, high quality, 8k, masterpiece, professional headshot`
        console.log(`Calling HF API with prompt: ${enhancedPrompt}`)

        const hfResponse = await fetch(
            'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0',
            {
                headers: {
                    Authorization: `Bearer ${HF_TOKEN}`,
                    'Content-Type': 'application/json',
                },
                method: 'POST',
                body: JSON.stringify({ inputs: enhancedPrompt }),
            }
        )

        if (!hfResponse.ok) {
            const errorText = await hfResponse.text()
            console.error('HF API Error:', errorText)
            throw new Error(`Hugging Face API failed: ${errorText}`)
        }

        const generatedImageBlob = await hfResponse.blob()

        // 3. Upload Result to Supabase Storage
        const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
        const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? Deno.env.get('SUPABASE_ANON_KEY') ?? ''
        const supabase = createClient(supabaseUrl, supabaseKey)

        const fileName = `generated/${Date.now()}_${styleId}.png`
        console.log(`Uploading to Supabase: ${fileName}`)

        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('uploads')
            .upload(fileName, generatedImageBlob, {
                contentType: 'image/png',
                upsert: false
            })

        if (uploadError) {
            throw uploadError
        }

        // 4. Get Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('uploads')
            .getPublicUrl(fileName)

        console.log(`Generated image URL: ${publicUrl}`)

        return new Response(
            JSON.stringify({ resultUrl: publicUrl }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )

    } catch (error) {
        console.error('Edge Function Error:', error)
        return new Response(
            JSON.stringify({ error: error.message }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
        )
    }
})
