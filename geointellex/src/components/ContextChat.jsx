import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { ChatMessage } from './ChatMessage';

export function ContextChat({ chatHistory, handleSendQuery, isProcessing }) {
    const [inputText, setInputText] = useState('');
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory]);

    const handleSend = (e) => {
        e.preventDefault();
        if (inputText.trim() && !isProcessing) {
            handleSendQuery(inputText);
            setInputText('');
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="p-6 pb-2">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-indigo-400" />
                    Context Chat
                </h2>
                <p className="text-slate-500 text-sm">Ask questions about your uploaded imagery.</p>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto mb-4 p-6 pt-2 custom-scrollbar">
                {chatHistory && chatHistory.length > 0 ? (
                    chatHistory.map((msg, index) => (
                        <ChatMessage key={index} message={msg} />
                    ))
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
                        <MessageSquare className="w-12 h-12 mb-2" />
                        <p>No messages yet</p>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Suggested Questions */}
            <div className="px-6 pb-4">
                <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider">Suggested Questions</p>
                <div className="flex flex-wrap gap-2">
                    {[
                        "Analyze this satellite image",
                        "Explain land cover classification",
                        "Detect water bodies in the image",
                        "What is the cloud coverage?",
                        "Summarize this region's features"
                    ].map((question, index) => (
                        <button
                            key={index}
                            onClick={() => !isProcessing && handleSendQuery(question)}
                            disabled={isProcessing}
                            className={`
                                text-xs px-3 py-1.5 rounded-full border transition-all duration-300
                                ${isProcessing
                                    ? 'bg-slate-900/30 border-slate-800 text-slate-600 cursor-not-allowed'
                                    : 'bg-slate-800/50 border-slate-700 text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-500/50 hover:text-indigo-200 hover:scale-105 hover:shadow-[0_0_10px_rgba(99,102,241,0.2)]'}
                            `}
                        >
                            {question}
                        </button>
                    ))}
                </div>
            </div>

            {/* Input Form */}
            <div className="p-6 pt-0 bg-transparent">
                <form onSubmit={handleSend} className="flex gap-3">
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Ask about your image file or next steps..."
                        rows="2"
                        className="flex-1 bg-slate-900/50 border border-indigo-500/20 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition-all"
                        disabled={isProcessing}
                    />
                    <button
                        type="submit"
                        disabled={!inputText.trim() || isProcessing}
                        className="w-16 h-auto rounded-xl transition-all duration-300 flex items-center justify-center font-medium shadow-lg text-white disabled:opacity-50 disabled:cursor-not-allowed
                            bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-indigo-500/20"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};