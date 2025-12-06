import React from 'react';
import { Home, Upload, BarChart, MapPin } from 'lucide-react';

export function Navigation({ currentPage, setCurrentPage }) {
    const tabs = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'upload', label: 'Upload & Setup', icon: Upload },
        { id: 'metrics', label: 'Metrics', icon: BarChart },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-indigo-500/10 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo Section */}
                <div
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => setCurrentPage('home')}
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-indigo-500/30 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent font-display tracking-tight">
                            GeoIntellix
                        </span>
                    </div>
                </div>

                {/* Navigation Items */}
                <div className="flex bg-slate-800/50 p-1.5 rounded-2xl border border-indigo-500/10 backdrop-blur-sm">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = currentPage === tab.id;

                        return (
                            <button
                                key={tab.id}
                                onClick={() => setCurrentPage(tab.id)}
                                className={`
                                    relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2.5
                                    ${isActive
                                        ? 'text-white shadow-lg shadow-indigo-900/20'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5'}
                                `}
                            >
                                {isActive && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl opacity-100 transition-opacity duration-300" />
                                )}
                                <span className="relative z-10 flex items-center gap-2">
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-current'}`} />
                                    {tab.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}