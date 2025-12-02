import { STYLES } from '../data/styles';

/**
 * AI Service Layer
 * Handles all AI generation logic and API calls
 */

export async function generateHeadshots(uploadedImageUrl, selectedStyleIds, enhancements = {}) {
    // 1. Identify which prompts to use
    const activeStyles = STYLES.filter(s => selectedStyleIds.includes(s.id));

    console.log("Processing Image:", uploadedImageUrl);
    console.log("Applying Styles:", activeStyles.map(s => s.name));
    console.log("Enhancements:", enhancements);

    // 2. Build the full prompt for each style
    const stylePrompts = activeStyles.map(style => {
        let fullPrompt = style.prompt;

        // Add enhancement prompts if enabled
        if (enhancements.smoothSkin) fullPrompt += ", smooth skin, flawless complexion";
        if (enhancements.whitening) fullPrompt += ", bright white teeth";
        if (enhancements.highRes) fullPrompt += ", 8k, ultra high resolution";

        return {
            styleId: style.id,
            styleName: style.name,
            prompt: fullPrompt
        };
    });

    console.log("Generated Prompts:", stylePrompts);

    // 3. Simulate API Delay (3 seconds)
    await new Promise(resolve => setTimeout(resolve, 3000));

    // 4. Return formatted results
    // In production, this would be the actual API response
    // For now, we return the original URL + style config for CSS simulation
    return activeStyles.map(style => ({
        id: crypto.randomUUID(),
        originalImage: uploadedImageUrl,
        styleConfig: style,
        createdAt: new Date().toISOString()
    }));
}

/**
 * Save generation results to localStorage
 */
export function saveGeneration(results) {
    const existingGenerations = JSON.parse(localStorage.getItem('saved_generations') || '[]');
    const newGeneration = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        images: results.map(r => r.originalImage) // In production, use the AI-generated URLs
    };
    localStorage.setItem('saved_generations', JSON.stringify([...existingGenerations, newGeneration]));
    return newGeneration;
}
