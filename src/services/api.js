import { supabase } from '../lib/supabase';

/**
 * Uploads an image file to Supabase Storage.
 * @param {File} file - The file object to upload.
 * @returns {Promise<{ data: string | null, error: any }>} - The public URL of the uploaded image or an error.
 */
export const uploadImage = async (file) => {
    try {
        // Sanitize filename (remove special chars, keep extension)
        const fileExt = file.name.split('.').pop();
        const fileName = file.name.replace(/[^a-zA-Z0-9]/g, '_');
        const cleanFileName = `${fileName}.${fileExt}`;

        // Generate unique path
        const filePath = `public/${Date.now()}_${cleanFileName}`;

        // Upload to 'uploads' bucket
        const { error: uploadError } = await supabase.storage
            .from('uploads')
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        // Get public URL
        const { data } = supabase.storage
            .from('uploads')
            .getPublicUrl(filePath);

        return { data: data.publicUrl, error: null };
    } catch (error) {
        console.error('Error uploading image:', error);
        return { data: null, error };
    }
};

/**
 * Records a new generation in the database.
 * @param {string} originalUrl - The URL of the original uploaded image.
 * @param {Array} styleApplied - The list of styles applied.
 * @returns {Promise<{ data: any, error: any }>} - The inserted data or an error.
 */
export const recordGeneration = async (originalUrl, styleApplied) => {
    try {
        const { data, error } = await supabase
            .from('generations')
            .insert([
                {
                    original_image_url: originalUrl,
                    style_applied: styleApplied
                }
            ])
            .select();

        if (error) {
            throw error;
        }

        return { data, error: null };
    } catch (error) {
        console.error('Error recording generation:', error);
        return { data: null, error };
    }
};

/**
 * Fetches all user generations from the database.
 * @returns {Promise<{ data: Array | null, error: any }>} - The list of generations or an error.
 */
export const fetchUserGenerations = async () => {
    try {
        const { data, error } = await supabase
            .from('generations')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            throw error;
        }

        return { data, error: null };
    } catch (error) {
        console.error('Error fetching generations:', error);
        return { data: null, error };
    }
};
