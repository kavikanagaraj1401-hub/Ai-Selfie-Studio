import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-grid-pattern">
            <div className="text-center max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-sm mb-8">
                        <Sparkles className="w-4 h-4" />
                        <span>Next Gen AI Headshots</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
                        Professional Headshots<br />
                        <span className="text-neutral-500">With a Single Selfie</span>
                    </h1>
                    <p className="mt-4 text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
                        Transform your casual selfies into studio-quality professional headshots in minutes. No photographer required.
                    </p>
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-neutral-200 transition-colors"
                    >
                        Go to Dashboard
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-neutral-400 mb-4">Original Selfies</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-neutral-800 border border-neutral-700">
                                    <img
                                        src={`https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop`}
                                        alt="Original"
                                        className="w-full h-full object-cover opacity-50 grayscale"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-white mb-4">AI Transformed</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-white/5">
                                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" alt="Result" className="w-full h-full object-cover" />
                            </div>
                            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-white/5">
                                <img src="https://images.unsplash.com/photo-1573496359-136d9198710d?w=400&h=400&fit=crop" alt="Result" className="w-full h-full object-cover" />
                            </div>
                            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-white/5">
                                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" alt="Result" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
