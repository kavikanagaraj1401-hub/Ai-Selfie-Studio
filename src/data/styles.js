export const STYLES = [
    {
        id: 'neon',
        name: 'Neon Punk',
        thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&q=80',
        description: 'Cyberpunk lighting',
        prompt: "cyberpunk character, neon lighting, blue and purple gradients, futuristic city background, high detail",
        cssOverlay: 'bg-gradient-to-tr from-violet-600/50 to-cyan-400/50 mix-blend-overlay',
        cssFilter: 'brightness-110 contrast-125 sepia-[.2]'
    },
    {
        id: 'studio',
        name: 'Studio Pro',
        thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
        description: 'Professional headshot',
        prompt: "professional corporate headshot, studio lighting, grey backdrop, 8k, sharp focus, suit and tie",
        cssOverlay: 'bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] mix-blend-multiply',
        cssFilter: 'brightness-105 contrast-110 saturate-[.9]'
    },
    {
        id: 'bw',
        name: 'B&W Film',
        thumbnail: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=200&q=80',
        description: 'Classic Noir',
        prompt: "black and white photography, film grain, noir style, high contrast",
        cssOverlay: 'bg-neutral-900/10 mix-blend-multiply',
        cssFilter: 'grayscale contrast-125 brightness-90'
    },
    {
        id: 'business',
        name: 'Business Elite',
        thumbnail: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
        description: 'Corporate professional',
        prompt: "executive business portrait, confident pose, modern office, natural lighting, professional attire",
        cssOverlay: 'bg-blue-900/20 mix-blend-multiply',
        cssFilter: 'brightness-105 contrast-110 saturate-95'
    },
    {
        id: 'outdoor',
        name: 'Natural Light',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        description: 'Outdoor portrait',
        prompt: "outdoor portrait, natural sunlight, bokeh background, warm tones, golden hour",
        cssOverlay: 'bg-gradient-to-b from-amber-200/30 to-transparent mix-blend-overlay',
        cssFilter: 'brightness-110 saturate-110 contrast-105'
    },
    {
        id: 'warm',
        name: 'Warm Glow',
        thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80',
        description: 'Soft warm lighting',
        prompt: "soft warm lighting, cozy atmosphere, gentle shadows, warm color grading",
        cssOverlay: 'bg-gradient-to-br from-orange-300/40 to-pink-300/30 mix-blend-overlay',
        cssFilter: 'brightness-108 saturate-115 contrast-102'
    },
    {
        id: 'vintage',
        name: 'Vintage Film',
        thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
        description: 'Retro film aesthetic',
        prompt: "vintage film photography, faded colors, film grain, retro aesthetic, 70s style",
        cssOverlay: 'bg-amber-100/30 mix-blend-overlay',
        cssFilter: 'sepia-[.3] brightness-95 contrast-110 saturate-80'
    },
    {
        id: 'dramatic',
        name: 'Dramatic Light',
        thumbnail: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
        description: 'High contrast drama',
        prompt: "dramatic lighting, high contrast, moody atmosphere, cinematic portrait, dark background",
        cssOverlay: 'bg-gradient-to-t from-black/60 via-transparent to-black/40 mix-blend-multiply',
        cssFilter: 'brightness-95 contrast-130 saturate-90'
    }
];

export const ENHANCEMENTS = [
    {
        id: 'smoothSkin',
        label: 'Smooth Skin',
        description: 'AI-powered skin smoothing',
        prompt: 'smooth skin, flawless complexion'
    },
    {
        id: 'whitening',
        label: 'Teeth Whitening',
        description: 'Brighten teeth naturally',
        prompt: 'bright white teeth, natural smile enhancement'
    },
    {
        id: 'highRes',
        label: 'High Resolution',
        description: 'Upscale to 4K quality',
        prompt: '8k, ultra high resolution, sharp details'
    }
];
