import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Pricing = () => {
    const plans = [
        {
            name: 'Starter',
            price: '$9',
            photos: '5 AI Photos',
            features: ['Standard Resolution', '2 Styles', '24h Turnaround'],
            popular: false
        },
        {
            name: 'Basic',
            price: '$19',
            photos: '20 AI Photos',
            features: ['High Resolution', '5 Styles', '1h Turnaround', 'Commercial Use'],
            popular: true
        },
        {
            name: 'Pro',
            price: '$29',
            photos: '40 AI Photos',
            features: ['4K Resolution', 'All Styles', 'Priority Support', 'Commercial Use', 'RAW Files'],
            popular: false
        }
    ];

    return (
        <div className="min-h-[calc(100vh-4rem)] py-20 px-4 sm:px-6 lg:px-8 bg-black bg-grid-pattern">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">Simple, Transparent Pricing</h1>
                    <p className="text-neutral-400 text-lg">Choose the perfect package for your professional needs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-8 rounded-2xl border ${plan.popular
                                    ? 'bg-neutral-900 border-white/20 shadow-2xl shadow-white/5'
                                    : 'bg-neutral-900/50 border-white/10'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-black text-sm font-bold flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                <span className="text-neutral-500">/one-time</span>
                            </div>

                            <div className="mb-8">
                                <p className="text-lg font-medium text-white mb-4">{plan.photos}</p>
                                <ul className="space-y-3">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-neutral-400 text-sm">
                                            <Check className="w-4 h-4 text-white" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Link
                                to="/dashboard"
                                className={`w-full py-3 rounded-xl font-semibold text-center block transition-colors ${plan.popular
                                        ? 'bg-white text-black hover:bg-neutral-200'
                                        : 'bg-neutral-800 text-white hover:bg-neutral-700'
                                    }`}
                            >
                                Get Started
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pricing;
