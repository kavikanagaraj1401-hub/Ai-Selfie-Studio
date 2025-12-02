import { STYLES } from '../data/styles';
import { supabase } from '../lib/supabase';

/**
 * AI Service Layer
 * Handles all AI generation logic and API calls
 */

export async function generateHeadshots(uploadedImageUrl, selectedStyleIds, enhancements = {}) {
    // 1. Identify which styles to use
    const activeStyles = STYLES.filter(s => selectedStyleIds.includes(s.id));

    console.log("Processing Image:", uploadedImageUrl);
    console.log("Applying Styles:", activeStyles.map(s => s.name));
    console.log("Enhancements:", enhancements);

    // 2. Generate AI images for each style
    const results = [];

    for (const style of activeStyles) {
        try {
            // Build the full prompt with enhancements
            let fullPrompt = style.prompt;

            // Add enhancement prompts if enabled
            if (enhancements.smoothSkin) fullPrompt += ", smooth skin, flawless complexion";
            if (enhancements.whitening) fullPrompt += ", bright white teeth";
            if (enhancements.highRes) fullPrompt += ", 8k, ultra high resolution";

            console.log(`Generating image for style: ${style.name}`);
            console.log(`Prompt: ${fullPrompt}`);

            // Call Supabase Edge Function
            const { data, error } = await supabase.functions.invoke('generate-headshot', {
                body: {
                    imageUrl: uploadedImageUrl,
                    prompt: fullPrompt,
                    styleId: style.id
                }
            });

            if (error) {
                console.error(`Error generating ${style.name}:`, error);
                // Add failed result with original image as fallback
                results.push({
                    id: crypto.randomUUID(),
                    originalImage: uploadedImageUrl,
                    generatedImage: null, // No generated image due to error
                    styleConfig: style,
                    createdAt: new Date().toISOString(),
                    error: error.message || 'Generation failed'
                });
                continue;
            }

            // Success - use the real AI-generated image
            console.log(`Successfully generated ${style.name}:`, data.resultUrl);
            results.push({
                id: crypto.randomUUID(),
                originalImage: uploadedImageUrl,
                generatedImage: data.resultUrl, // Real AI image from cloud
                styleConfig: style,
                createdAt: new Date().toISOString()
            });

        } catch (err) {
            console.error(`Exception generating ${style.name}:`, err);
            // Add failed result with original image as fallback
            results.push({
                id: crypto.randomUUID(),
                originalImage: uploadedImageUrl,
                generatedImage: null,
                styleConfig: style,
                createdAt: new Date().toISOString(),
                error: err.message || 'Unexpected error'
            });
        }
    }

    return results;
}

/**
 * Save generation results to localStorage
 */
export function saveGeneration(results) {
    const existingGenerations = JSON.parse(localStorage.getItem('saved_generations') || '[]');
    const newGeneration = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        images: results.map(r => r.generatedImage || r.originalImage) // Use AI-generated image, fallback to original
    };
    localStorage.setItem('saved_generations', JSON.stringify([...existingGenerations, newGeneration]));
    return newGeneration;
}
