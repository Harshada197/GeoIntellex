import React from 'react';
import { ArrowRight, Globe, Activity } from 'lucide-react';

export function LandingPage({ setCurrentPage }) {
    // heroImage variable removed as it is now used directly in className

    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-950">
            {/* HER SECTION */}
            <div className="relative min-h-screen flex items-center justify-center">

                {/* Background Image Layer */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-20 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')]"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
                </div>

                {/* Decorative Orbs - Blue/Indigo Theme */}
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] animate-pulse" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] animate-pulse delay-1000" />

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-20">

                    {/* Hero Title - Larger & Increased Padding */}
                    <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight text-white font-display leading-tight">
                        Geo
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">Intellix</span>
                    </h1>

                    {/* Main Description - Broken Line */}
                    <p className="text-2xl md:text-2xl text-slate-300 mb-8 font-light leading-relaxed max-w-4xl mx-auto">
                        Grounded Vision-Language Model <br className="hidden md:block" />
                        for <span className="text-white font-semibold">Satellite Imagery Analysis</span>.
                    </p>

                    <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        A dedicated platform utilizing GeoChat LLM architecture to provide rapid, verifiable, and visually grounded insights from high-resolution remote sensing data.
                    </p>

                    {/* Action Buttons - Removed Documentation Button */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button
                            onClick={() => setCurrentPage('upload')}
                            className="group relative px-10 py-5 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl font-bold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all duration-300 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <span className="relative flex items-center justify-center gap-3 text-lg">
                                Start Analysis <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* NEW ABOUT SECTION - Dark Background */}
            <div className="bg-slate-900/50 py-24 px-6 relative z-10 border-y border-white/5 backdrop-blur-sm">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-display">
                        Bridging the Gap Between <br className="hidden md:block" /> Data and Decision
                    </h2>

                    <div className="space-y-6 text-lg text-slate-400 leading-relaxed font-light">
                        <p>
                            <strong className="text-indigo-600 font-semibold">GeoIntellix</strong> democratizes access to complex satellite intelligence.
                            Traditional remote sensing requires specialized expertise and hours of manual analysis.
                        </p>
                        <p>
                            We solve this by integrating state-of-the-art <strong>Vision-Language Models (VLMs)</strong> directly with geospatial data pipelines.
                            Our platform interprets high-resolution satellite imagery through natural language, allowing users to
                            simply <em>ask</em> questions and receive grounded, verifiable insights instantly.
                        </p>
                        <p>
                            Whether monitoring urban infrastructure, tracking environmental changes, or analyzing agricultural patterns,
                            GeoIntellix turns pixels into actionable intelligence.
                        </p>
                    </div>
                </div>
            </div>

            {/* NEW FEATURES SECTION */}
            <div className="bg-black py-32 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    {/* Header with Animated Lines */}
                    <div className="flex items-center justify-center gap-8 mb-20">
                        <div className="h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-full max-w-[200px] animate-[slide-right_1.5s_ease-out_forwards] opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }} />
                        <h2 className="text-4xl md:text-5xl font-bold text-white text-center font-display tracking-tight whitespace-nowrap">
                            Why GeoIntellix ?
                        </h2>
                        <div className="h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-full max-w-[200px] animate-[slide-left_1.5s_ease-out_forwards] opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }} />
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "High Accuracy Detection", desc: "State-of-the-art VLM integration ensures 98%+ precision in object identification." },
                            { title: "Secure Data Pipeline", desc: "End-to-end encryption for all satellite imagery uploads and analysis results." },
                            { title: "Real-Time Processing", desc: "Instantaneous inference delivering actionable insights in under 2 seconds." },
                            { title: "Multi-Band Support", desc: "Native compatibility with RGB, NIR, and SWIR spectral bands for deep analysis." },
                            { title: "Scalable Architecture", desc: "Cloud-native infrastructure designed to handle petabytes of geospatial data." },
                            { title: "Grounded Visuals", desc: "Visual bounding boxes and segmentation masks overlayed directly on your maps." }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="group relative bg-slate-900 rounded-2xl p-8 pt-10 overflow-hidden hover:scale-[1.02] transition-all duration-300 ease-out border border-slate-800"
                            >
                                {/* Bottom Neon Accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <p className="text-indigo-400 text-sm font-bold tracking-widest uppercase mb-3 opacity-80">
                                    {feature.label}
                                </p>
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-400 font-light leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes slide-right {
                    0% { transform: translateX(-100px); opacity: 0; }
                    100% { transform: translateX(0); opacity: 1; }
                }
                @keyframes slide-left {
                    0% { transform: translateX(100px); opacity: 0; }
                    100% { transform: translateX(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};