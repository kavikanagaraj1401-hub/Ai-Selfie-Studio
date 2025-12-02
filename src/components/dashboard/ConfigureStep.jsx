import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Zap, Check, Plus } from 'lucide-react';
import { STYLES, ENHANCEMENTS } from '../../data/styles';

const ConfigureStep = ({ image, onGenerate }) => {
    const [selectedStyles, setSelectedStyles] = useState(['studio']);
    const [enhancements, setEnhancements] = useState({
        smoothSkin: true,
        whitening: false,
        highRes: false,
    });

    const toggleStyle = (styleId) => {
        setSelectedStyles(prev => {
            if (prev.includes(styleId)) {
                return prev.filter(id => id !== styleId);
            } else {
                return [...prev, styleId];
            }
        });
    };

    const toggleEnhancement = (key) => {
        setEnhancements(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleGenerate = () => {
        onGenerate(selectedStyles, enhancements);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-7xl mx-auto pb-32"
        >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left Column: Uploaded Photo (5/12) */}
                <div className="md:col-span-5">
                    <div className="sticky top-24">
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                            <img src={image} alt="Uploaded" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>

                {/* Right Column: Controls (7/12) */}
                <div className="md:col-span-7">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">Configure Generation</h2>
                        <p className="text-neutral-400">Customize how you want your professional headshots to look.</p>
                    </div>

                    {/* Section 1: Select Styles */}
                    <div className="mb-8">
                        <label className="text-sm font-medium text-neutral-300 flex items-center gap-2 mb-4">
                            <Wand2 className="w-4 h-4" />
                            Select Styles
                        </label>
                        <div className="grid grid-cols-4 gap-3">
                            {STYLES.map((style) => {
                                const isSelected = selectedStyles.includes(style.id);
                                return (
                                    <button
                                        key={style.id}
                                        onClick={() => toggleStyle(style.id)}
                                        className={`group relative aspect-square rounded-lg overflow-hidden transition-all duration-300 ${isSelected
                                                ? 'ring-2 ring-white shadow-lg'
                                                : 'opacity-70 hover:opacity-100'
                                            }`}
                                        title={style.description}
                                    >
                                        <img
                                            src={style.thumbnail}
                                            alt={style.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                        {/* Style Name */}
                                        <div className="absolute bottom-2 left-2 right-2">
                                            <span className="text-xs font-medium text-white">
                                                {style.name}
                                            </span>
                                        </div>

                                        {/* Selection Indicator */}
                                        {isSelected && (
                                            <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-lg">
                                                <Check className="w-3 h-3 text-black stroke-[3]" />
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Section 2: Enhancement Filters */}
                    <div className="mb-8">
                        <label className="text-sm font-medium text-neutral-300 flex items-center gap-2 mb-4">
                            <Zap className="w-4 h-4" />
                            Enhancement Filters
                        </label>
                        <div className="flex flex-wrap gap-3">
                            {ENHANCEMENTS.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => toggleEnhancement(item.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${enhancements[item.id]
                                            ? 'bg-white text-black'
                                            : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                                        }`}
                                    title={item.description}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Custom Edits Link */}
                    <div className="mb-8">
                        <button className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-sm">
                            <Plus className="w-4 h-4" />
                            <span>Add custom edits (Optional)</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer: Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 w-full bg-black border-t border-white/10 p-4 z-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="hidden md:block">
                        <p className="text-white font-medium">
                            1 Generation Cost: <span className="text-neutral-400">$0.00 (Demo)</span>
                        </p>
                    </div>
                    <button
                        onClick={handleGenerate}
                        disabled={selectedStyles.length === 0}
                        className={`w-full md:w-auto px-8 py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all ${selectedStyles.length === 0
                                ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
                                : 'bg-white text-black hover:bg-neutral-200 shadow-white/10'
                            }`}
                    >
                        <Zap className="w-5 h-5" />
                        Generate Photos
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ConfigureStep;
