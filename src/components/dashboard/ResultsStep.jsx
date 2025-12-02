import React from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, RefreshCw } from 'lucide-react';

const ResultsStep = ({ results = [], onReset }) => {
    // Fallback to demo images if no results provided
    const displayImages = results.length > 0 ? results : [
        { id: 1, generatedImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop", styleConfig: { name: "Demo" } },
        { id: 2, generatedImage: "https://images.unsplash.com/photo-1573496359-136d9198710d?w=600&h=600&fit=crop", styleConfig: { name: "Demo" } },
        { id: 3, generatedImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop", styleConfig: { name: "Demo" } },
        { id: 4, generatedImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop", styleConfig: { name: "Demo" } },
        { id: 5, generatedImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop", styleConfig: { name: "Demo" } },
        { id: 6, generatedImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=600&fit=crop", styleConfig: { name: "Demo" } }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-6xl mx-auto"
        >
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-white">Your Headshots</h2>
                    <p className="text-neutral-400">Generated successfully. Click to download.</p>
                </div>
                <button
                    onClick={onReset}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
                >
                    <RefreshCw className="w-4 h-4" />
                    Start Over
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayImages.map((result, index) => (
                    <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative aspect-square rounded-2xl overflow-hidden bg-neutral-900"
                    >
                        {/* Display AI-generated image or original as fallback */}
                        <img
                            src={result.generatedImage || result.originalImage}
                            alt={`Result ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Error indicator if generation failed */}
                        {result.error && (
                            <div className="absolute top-2 right-2 px-2 py-1 bg-red-500/90 text-white text-xs rounded">
                                Failed
                            </div>
                        )}

                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                            <button className="p-3 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors">
                                <Download className="w-5 h-5" />
                            </button>
                            <button className="p-3 rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/30 transition-colors">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default ResultsStep;
