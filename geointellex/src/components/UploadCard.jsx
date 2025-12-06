import React, { useRef, useState } from 'react';
import { Upload, X, FileImage, CheckCircle, Image as ImageIcon } from 'lucide-react';

export function UploadCard({ uploadedFile, handleFileChange }) {
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFileChange(file);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) handleFileChange(file);
    };

    return (
        <div className="w-full h-full">
            {!uploadedFile ? (
                <div
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`
                        relative h-[400px] rounded-3xl border-2 border-dashed transition-all duration-300 group cursor-pointer flex flex-col items-center justify-center text-center p-8
                        ${isDragging
                            ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]'
                            : 'border-slate-700 bg-slate-900/50 hover:border-indigo-400 hover:bg-slate-800/80'}
                    `}
                >
                    <div className={`
                        w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-transform duration-500
                        ${isDragging ? 'bg-indigo-500/20 rotate-12' : 'bg-slate-800 group-hover:bg-slate-700 group-hover:-translate-y-2'}
                    `}>
                        <Upload className={`w-10 h-10 ${isDragging ? 'text-indigo-500' : 'text-slate-400 group-hover:text-indigo-400'} transition-colors duration-300`} />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2 font-display">
                        Drop your image file here
                    </h3>
                    <p className="text-slate-400 text-lg mb-8">
                        or <span className="text-indigo-400 font-medium border-b border-indigo-400/30 hover:border-indigo-400 pb-0.5 transition-colors">click to browse</span>
                    </p>

                    <div className="flex items-center gap-4 text-sm text-slate-500 font-medium uppercase tracking-wider">
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                            <ImageIcon className="w-4 h-4" /> .JPG
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                            <FileImage className="w-4 h-4" /> .TIF
                        </span>
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,.tif,.tiff"
                        onChange={handleFileSelect}
                        className="hidden"
                    />
                </div>
            ) : (
                <div className="relative h-[400px] rounded-3xl overflow-hidden border border-slate-700 shadow-2xl group">
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/40 transition-colors z-10" />
                    <img
                        src={URL.createObjectURL(uploadedFile)}
                        alt="Preview"
                        className="w-full h-full object-cover"
                    />

                    {/* Overlay Details */}
                    <div className="absolute top-4 left-4 z-20">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/90 backdrop-blur-md text-white font-semibold shadow-lg text-sm">
                            <CheckCircle className="w-4 h-4" /> Upload Successful
                        </span>
                    </div>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleFileChange(null);
                        }}
                        className="absolute top-4 right-4 z-20 p-3 bg-red-500/90 text-white rounded-xl hover:bg-red-600 hover:scale-105 transition-all duration-200 shadow-lg backdrop-blur-sm"
                        title="Remove file"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* File Info Bar */}
                    <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-20">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/10">
                                <FileImage className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold truncate max-w-[200px]">{uploadedFile.name}</p>
                                <p className="text-slate-300 text-sm">{(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
