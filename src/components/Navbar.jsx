import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="border-b border-white/10 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold tracking-tight text-white">21Grams.</span>
                    </Link>

                    {/* Center Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/dashboard"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/dashboard'
                                    ? 'text-white font-bold'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Dashboard
                        </Link>
                        <Link
                            to="/create"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/create'
                                    ? 'text-white font-bold'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Create
                        </Link>
                        <Link
                            to="/pricing"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/pricing'
                                    ? 'text-white font-bold'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Pricing
                        </Link>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-4">
                        {/* Credits Badge */}
                        <div className="rounded-full bg-neutral-800 px-3 py-1 text-xs text-white flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            10 credits
                        </div>

                        {/* Avatar */}
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                            R
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
