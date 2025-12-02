import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Image as ImageIcon, Clock } from 'lucide-react';
import { fetchUserGenerations } from '../services/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [generations, setGenerations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGenerations();
    }, []);

    const fetchGenerations = async () => {
        try {
            const { data, error } = await fetchUserGenerations();
            if (error) throw error;
            setGenerations(data || []);
        } catch (error) {
            console.error('Error fetching generations:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Your Gallery</h1>
                        <p className="text-neutral-400">Manage and download your AI-generated headshots.</p>
                    </div>
                    <button
                        onClick={() => navigate('/create')}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-neutral-200 transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        New Generation
                    </button>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                    </div>
                ) : generations.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-24 bg-neutral-900/50 rounded-3xl border border-white/5"
                    >
                        <div className="w-20 h-20 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ImageIcon className="w-10 h-10 text-neutral-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No generations yet</h3>
                        <p className="text-neutral-400 mb-8 max-w-md mx-auto">
                            Upload your first photo to start generating professional AI headshots in seconds.
                        </p>
                        <button
                            onClick={() => navigate('/create')}
                            className="px-8 py-3 bg-white text-black rounded-xl font-bold hover:bg-neutral-200 transition-colors"
                        >
                            Start Generating
                        </button>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {generations.map((gen) => (
                            <motion.div
                                key={gen.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all"
                            >
                                <div className="aspect-[4/3] relative group">
                                    {/* Display the first generated image or original if none */}
                                    <img
                                        src={gen.generated_images?.[0] || gen.original_image_url}
                                        alt="Generation"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button className="px-6 py-2 bg-white text-black rounded-lg font-bold text-sm">
                                            View All
                                        </button>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex items-center justify-between text-sm text-neutral-400 mb-2">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            <span>{new Date(gen.created_at).toLocaleDateString()}</span>
                                        </div>
                                        <span className="px-2 py-1 bg-neutral-800 rounded text-xs text-white">
                                            {gen.style_applied?.length || 0} Styles
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
