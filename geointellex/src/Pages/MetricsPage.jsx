import React from 'react';
import { AlertCircle, HardHat, Layers, Clock, CheckCircle2, XCircle, Activity, BarChart3, Database } from 'lucide-react';
import { ChatMessage } from '../components/ChatMessage';

export function MetricsPage({ chatHistory, uploadedFile, setCurrentPage }) {

    // Mock Data for Historical Analysis
    const mockHistory = [
        { id: 104, date: '2025-11-20', image: 'Sentinel-2', status: 'Success', primaryQuery: 'Identify infrastructure changes in Pune.', time: '14.2s', thumb: 'https://placehold.co/40x40/004c8c/ffffff?text=S4' },
        { id: 103, date: '2025-11-18', image: 'Landsat-8', status: 'Success', primaryQuery: 'Water level change detection in reservoir.', time: '10.5s', thumb: 'https://placehold.co/40x40/155724/ffffff?text=L8' },
        { id: 102, date: '2025-11-15', image: 'WorldView-3', status: 'Partial Success', primaryQuery: 'Count vehicles in industrial zone.', time: '18.9s', thumb: 'https://placehold.co/40x40/664d03/ffffff?text=W3' },
        { id: 101, date: '2025-11-10', image: 'Sentinel-2', status: 'Failure', primaryQuery: 'Classify forest health after fire.', time: '5.1s', thumb: 'https://placehold.co/40x40/851d27/ffffff?text=S2' },
    ];

    const isCurrentAnalysisReady = uploadedFile && chatHistory.length > 1; // At least one user query + model response

    return (
        <div className="min-h-screen pt-28 pb-12 px-6 bg-slate-950">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 font-display">
                        System Analysis & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">Metrics</span>
                    </h1>
                    <p className="text-xl text-slate-400 font-light">
                        Real-time session insights and historical job tracking.
                    </p>
                </div>

                {/* System Metrics Showcase */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12 border-y border-white/5 py-8 bg-slate-900/30 rounded-2xl">
                    <div className="text-center">
                        <p className="text-4xl font-bold text-white mb-1">98%</p>
                        <p className="text-sm text-slate-500 uppercase tracking-wider">Classification Accuracy</p>
                    </div>
                    <div className="text-center">
                        <p className="text-4xl font-bold text-white mb-1">&lt; 2s</p>
                        <p className="text-sm text-slate-500 uppercase tracking-wider">Processing Time</p>
                    </div>
                    <div className="hidden md:block text-center">
                        <p className="text-4xl font-bold text-white mb-1 flex items-center justify-center gap-2">
                            <Activity className="w-6 h-6 text-indigo-400" /> Multi-Band
                        </p>
                        <p className="text-sm text-slate-500 uppercase tracking-wider">Spectral Support</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8">

                    {/* --- Current Analysis Section (Top/Left) --- */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        <div className="bg-slate-900/50 backdrop-blur-xl rounded-[2rem] border border-indigo-500/10 shadow-2xl p-8 flex-1">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <Activity className='w-6 h-6 text-indigo-400' /> Live Analysis Session
                            </h2>

                            {isCurrentAnalysisReady ? (
                                <div className="bg-black/30 rounded-2xl p-6 h-[500px] overflow-y-auto custom-scrollbar border border-white/5">
                                    {chatHistory.map((msg, index) => (
                                        <ChatMessage key={index} message={msg} />
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-slate-700/50 rounded-2xl h-[500px]">
                                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                                        <BarChart3 className="w-8 h-8 text-indigo-500" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">No Active Session</h3>
                                    <p className="text-slate-400 max-w-md mx-auto text-center mb-8">
                                        Upload an image and start a chat to view live analysis metrics.
                                    </p>
                                    <button
                                        onClick={() => setCurrentPage('upload')}
                                        className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/20 transition-all duration-300"
                                    >
                                        Start New Analysis
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* --- Historical Analysis Section (Bottom/Right) --- */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-slate-900/50 backdrop-blur-xl rounded-[2rem] border border-indigo-500/10 shadow-2xl p-8 h-full">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <Database className='w-6 h-6 text-indigo-400' /> Recent Jobs
                            </h2>

                            <div className="overflow-hidden rounded-xl border border-white/5">
                                <table className="w-full text-left text-slate-300">
                                    <thead className="text-xs uppercase bg-black/30 text-slate-400">
                                        <tr>
                                            <th className="px-5 py-4 font-semibold tracking-wider">Source</th>
                                            <th className="px-5 py-4 font-semibold tracking-wider">Query</th>
                                            <th className="px-5 py-4 font-semibold tracking-wider text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {mockHistory.map((job) => (
                                            <tr
                                                key={job.id}
                                                className="hover:bg-white/5 transition-colors cursor-pointer group"
                                            >
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={job.thumb}
                                                            alt={job.image}
                                                            className="w-10 h-10 rounded-lg object-cover border border-white/10"
                                                        />
                                                        <div>
                                                            <p className="text-white font-medium text-sm">{job.image}</p>
                                                            <p className="text-xs text-slate-500">{job.date}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <p className="text-sm text-slate-300 truncate max-w-[150px] group-hover:text-white transition-colors">
                                                        {job.primaryQuery}
                                                    </p>
                                                    <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                                                        <Clock className="w-3 h-3" /> {job.time}
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 text-right">
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${job.status === 'Success'
                                                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                        : job.status === 'Partial Success'
                                                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                                                        }`}>
                                                        {job.status === 'Success' && <CheckCircle2 className="w-3 h-3" />}
                                                        {job.status === 'Failure' && <XCircle className="w-3 h-3" />}
                                                        {job.status === 'Partial Success' && <AlertCircle className="w-3 h-3" />}
                                                        {job.status === 'Success' ? 'Done' : job.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <button className="w-full mt-6 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm font-medium">
                                View Full History
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}