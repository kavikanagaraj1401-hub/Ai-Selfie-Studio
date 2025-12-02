import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const ProcessingStep = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('Analyzing face...');

    useEffect(() => {
        const duration = 5000; // 5 seconds
        const interval = 50;
        const steps = duration / interval;
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep++;
            const newProgress = Math.min((currentStep / steps) * 100, 100);
            setProgress(newProgress);

            if (newProgress > 20 && newProgress < 50) setStatus('Relighting scene...');
            if (newProgress > 50 && newProgress < 80) setStatus('Applying style transfer...');
            if (newProgress > 80) setStatus('Finalizing details...');

            if (currentStep >= steps) {
                clearInterval(timer);
                onComplete();
            }
        }, interval);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-md mx-auto text-center py-20"
        >
            <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-neutral-800" />
                <motion.div
                    className="absolute inset-0 rounded-full border-4 border-white border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">{Math.round(progress)}%</span>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{status}</h2>
            <p className="text-neutral-400">This usually takes about 5 seconds.</p>

            <div className="mt-8 h-2 bg-neutral-900 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-white"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </motion.div>
    );
};

export default ProcessingStep;
