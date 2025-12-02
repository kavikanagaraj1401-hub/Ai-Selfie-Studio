import React from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadStep = ({ onUpload }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl mx-auto"
        >
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Upload Your Selfie</h2>
                <p className="text-neutral-400">Drag and drop or click to upload. Best results with good lighting.</p>
            </div>

            <div
                onClick={onUpload}
                className="group relative aspect-video rounded-3xl border-2 border-dashed border-neutral-700 bg-neutral-900/50 hover:bg-neutral-900 hover:border-neutral-500 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 overflow-hidden"
            >
                <div className="p-4 rounded-full bg-neutral-800 group-hover:bg-neutral-700 transition-colors">
                    <Upload className="w-8 h-8 text-neutral-400 group-hover:text-white transition-colors" />
                </div>
                <div className="text-center">
                    <p className="text-lg font-medium text-white">Click to upload</p>
                    <p className="text-sm text-neutral-500">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                </div>

                {/* Decorative background elements */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
                </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm text-neutral-400">Good Lighting</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm text-neutral-400">Clear Face</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm text-neutral-400">No Glasses</span>
                </div>
            </div>
        </motion.div>
    );
};

export default UploadStep;
