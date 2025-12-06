import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { ContextChat } from '../components/ContextChat';
import { UploadCard } from '../components/UploadCard';

export function UploadPage({ uploadedFile, handleFileChange, setCurrentPage, chatHistory, handleSendQuery, isProcessing }) {
    const isReady = uploadedFile !== null;

    return (
        <div className="min-h-screen pt-28 pb-12 px-6 bg-slate-950">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 font-display">
                            Data Ingestion & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">Setup</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl font-light">
                            Securely upload high-resolution satellite imagery to initialize the grounded vision-language model pipeline.
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 h-full">
                    {/* Left Column: Upload Interface (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-slate-900/50 backdrop-blur-xl rounded-[2rem] p-1 border border-indigo-500/10 shadow-2xl h-full flex flex-col">
                            <div className="p-8 pb-4">
                                <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-1">
                                    <Sparkles className="w-5 h-5 text-indigo-400" />
                                    Input Source
                                </h2>
                                <p className="text-slate-500 text-sm">Supported formats: .TIFF, .JPG, .PNG</p>
                            </div>

                            <div className="px-6 flex-1">
                                <UploadCard
                                    uploadedFile={uploadedFile}
                                    handleFileChange={handleFileChange}
                                />
                            </div>

                            <div className="p-6 pt-4">
                                <button
                                    onClick={() => setCurrentPage('metrics')}
                                    disabled={!isReady}
                                    className={`
                                        w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg
                                        ${isReady
                                            ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white hover:shadow-indigo-500/25 hover:scale-[1.02]'
                                            : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'}
                                    `}
                                >
                                    Start Analysis
                                    <ArrowRight className={`w-5 h-5 ${isReady ? 'animate-pulse' : ''}`} />
                                </button>
                                {!isReady && (
                                    <p className="text-center text-xs text-slate-600 mt-3">
                                        Please upload an image to proceed to analytics
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Context Chat (7 cols) */}
                    <div className="lg:col-span-7">
                        <div className="h-full bg-slate-900/50 backdrop-blur-xl rounded-[2rem] border border-indigo-500/10 shadow-2xl overflow-hidden">
                            <ContextChat
                                chatHistory={chatHistory}
                                handleSendQuery={handleSendQuery}
                                isProcessing={isProcessing}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}