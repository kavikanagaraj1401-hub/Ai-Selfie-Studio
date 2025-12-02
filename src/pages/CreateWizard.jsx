import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { UploadCloud, Sliders, Sparkles, ArrowUp, Edit2 } from 'lucide-react';
import ConfigureStep from '../components/dashboard/ConfigureStep';
import ProcessingStep from '../components/dashboard/ProcessingStep';
import { generateHeadshots } from '../services/aiService';
import { uploadImage, recordGeneration, fetchUserGenerations } from '../services/api';

const CreateWizard = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [step, setStep] = useState(1);
    const [uploadedImage, setUploadedImage] = useState(null);
    const [generatedResults, setGeneratedResults] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [previousUploads, setPreviousUploads] = useState([]);

    const steps = [
        { number: 1, name: 'Upload', icon: UploadCloud },
        { number: 2, name: 'Configure', icon: Sliders },
        { number: 3, name: 'Results', icon: Sparkles },
    ];

    useEffect(() => {
        loadPreviousUploads();
    }, []);

    const loadPreviousUploads = async () => {
        const { data } = await fetchUserGenerations();
        if (data) {
            // Extract unique original_image_urls
            const uniqueUploads = [...new Set(data.map(item => item.original_image_url))].slice(0, 3);
            setPreviousUploads(uniqueUploads);
        }
    };

    const handleUpload = async (file) => {
        setIsUploading(true);
        const { data, error } = await uploadImage(file);
        setIsUploading(false);

        if (error) {
            alert('Failed to upload file. Please try again.');
            return;
        }

        if (data) {
            setUploadedImage(data);
            setStep(2);
        }
    };

    const handleFileSelect = async (event) => {
        const file = event.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            await handleUpload(file);
        }
    };

    const handleDrop = async (event) => {
        event.preventDefault();
        const file = event.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            await handleUpload(file);
        }
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handlePreviousUpload = (imageUrl) => {
        setUploadedImage(imageUrl);
        setStep(2);
    };

    const handleGenerate = async (selectedStyles, enhancements) => {
        setStep(3);

        try {
            // Call AI service (Simulation)
            const results = await generateHeadshots(uploadedImage, selectedStyles, enhancements);
            setGeneratedResults(results);

            // Record generation for each style
            for (const styleId of selectedStyles) {
                await recordGeneration(uploadedImage, [styleId]);
            }

            setStep(4);
        } catch (error) {
            console.error('Error processing generation:', error);
            alert('Failed to process generation.');
            setStep(4);
        }
    };

    const handleGoToDashboard = () => {
        navigate('/dashboard');
    };

    const handleReset = () => {
        setStep(1);
        setUploadedImage(null);
        setGeneratedResults([]);
    };

    return (
        <div className="min-h-screen pb-24">
            {/* Stepper */}
            <div className="py-12">
                <div className="max-w-2xl mx-auto px-4">
                    <div className="flex items-center justify-center">
                        {steps.map((s, index) => (
                            <React.Fragment key={s.number}>
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step >= s.number
                                            ? 'bg-white text-black'
                                            : 'bg-transparent border border-neutral-700 text-neutral-500'
                                            }`}
                                    >
                                        {s.number}
                                    </div>
                                    <span
                                        className={`mt-2 text-sm font-medium ${step >= s.number ? 'text-white' : 'text-neutral-500'
                                            }`}
                                    >
                                        {s.name}
                                    </span>
                                </div>
                                {index < steps.length - 1 && (
                                    <div
                                        className={`w-24 h-0.5 mx-4 mb-6 transition-all ${step > s.number ? 'bg-white' : 'bg-neutral-800'
                                            }`}
                                    />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            {/* Step Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="text-center"
                        >
                            {/* Hero Section */}
                            <div className="mb-16">
                                <h1 className="text-6xl font-bold text-white mb-6 tracking-tight">
                                    The Weight of a Single Photo.
                                </h1>
                                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                                    Generative imagery that captures more than just your face.
                                </p>
                            </div>

                            {/* Upload Portal */}
                            <div className="max-w-3xl mx-auto">
                                <div
                                    onClick={handleUploadClick}
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                    className="group relative h-96 rounded-3xl bg-neutral-900/50 border border-white/5 hover:border-white/10 transition-all cursor-pointer flex flex-col items-center justify-center gap-6"
                                >
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />

                                    <div className="w-20 h-20 rounded-full bg-neutral-800 group-hover:bg-neutral-700 flex items-center justify-center transition-colors">
                                        {isUploading ? (
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                                        ) : (
                                            <ArrowUp className="w-8 h-8 text-white" />
                                        )}
                                    </div>

                                    <div className="text-center">
                                        <p className="text-xl font-bold text-white mb-2">
                                            {isUploading ? 'Uploading...' : 'Drop your photo here'}
                                        </p>
                                        <p className="text-sm text-neutral-500">
                                            or click to open the portal. Supports JPG, PNG, WEBP.
                                        </p>
                                    </div>

                                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
                                    </div>
                                </div>

                                {/* Previous Uploads Section */}
                                {previousUploads.length > 0 && (
                                    <div className="mt-12">
                                        <p className="text-sm text-gray-500 mb-4">Or select from previous uploads</p>
                                        <div className="flex items-center justify-center gap-4 mb-6">
                                            {previousUploads.map((img, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => handlePreviousUpload(img)}
                                                    className="w-16 h-16 rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all hover:scale-105"
                                                >
                                                    <img
                                                        src={img}
                                                        alt={`Previous upload ${index + 1}`}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                        <button className="flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors mx-auto">
                                            <Edit2 className="w-4 h-4" />
                                            <span className="text-sm">Manage uploads</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <ConfigureStep key="configure" image={uploadedImage} onGenerate={handleGenerate} />
                    )}

                    {step === 3 && (
                        <ProcessingStep key="processing" onComplete={() => { }} />
                    )}

                    {step === 4 && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-8"
                        >
                            {/* Results Grid */}
                            <div className="max-w-6xl mx-auto">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h2 className="text-3xl font-bold text-white">Your Headshots</h2>
                                        <p className="text-neutral-400">Generated successfully. Click to download.</p>
                                    </div>
                                    <button
                                        onClick={handleReset}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
                                    >
                                        Start Over
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {generatedResults.map((result, index) => (
                                        <motion.div
                                            key={result.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="group relative aspect-square rounded-xl overflow-hidden bg-neutral-900 border border-white/10"
                                        >
                                            {/* Display AI-generated image or original as fallback */}
                                            <img
                                                src={result.generatedImage || result.originalImage}
                                                alt={`${result.styleConfig.name} style`}
                                                className="w-full h-full object-cover"
                                            />

                                            {/* Error indicator if generation failed */}
                                            {result.error && (
                                                <div className="absolute top-2 right-2 px-2 py-1 bg-red-500/90 text-white text-xs rounded">
                                                    Failed
                                                </div>
                                            )}

                                            {/* Hover Overlay */}
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                                <p className="text-white font-semibold">{result.styleConfig.name}</p>
                                                <p className="text-neutral-300 text-sm">{result.styleConfig.description}</p>
                                                {result.generatedImage && (
                                                    <p className="text-green-400 text-xs">✓ AI Generated</p>
                                                )}
                                                {result.error && (
                                                    <p className="text-red-400 text-xs px-2 text-center">{result.error}</p>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="text-center">
                                <button
                                    onClick={handleGoToDashboard}
                                    className="px-8 py-3 bg-white text-black rounded-xl font-bold text-lg hover:bg-neutral-200 transition-colors"
                                >
                                    Go to Dashboard
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CreateWizard;
