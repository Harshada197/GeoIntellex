import React from 'react';
import { Bot, User } from 'lucide-react';

// Component for a single chat message
export const ChatMessage = ({ message }) => {
    const isModel = message.sender === 'model';

    return (
        <div className={`flex ${isModel ? 'justify-start' : 'justify-end'} mb-6 group`}>
            <div className={`
                flex items-start gap-3 max-w-[85%] 
                ${isModel ? 'flex-row' : 'flex-row-reverse'}
            `}>

                {/* Avatar */}
                <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border shadow-lg
                    ${isModel
                        ? 'bg-slate-800 border-slate-700 text-indigo-400'
                        : 'bg-indigo-600 border-indigo-500 text-white'}
                `}>
                    {isModel ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                {/* Message Bubble */}
                <div className={`
                    relative p-4 rounded-2xl text-sm leading-relaxed shadow-md backdrop-blur-sm border
                    ${isModel
                        ? 'bg-slate-800/80 border-slate-700/50 text-slate-200 rounded-tl-none'
                        : 'bg-gradient-to-br from-indigo-600 to-blue-600 border-white/10 text-white rounded-tr-none'}
                `}>
                    <div className="flex items-center gap-2 mb-1.5 opacity-70 text-xs font-medium">
                        <span>{isModel ? 'GeoChat Assistant' : 'You'}</span>
                        <span className="w-0.5 h-0.5 bg-current rounded-full" />
                        <span>{message.timestamp}</span>
                    </div>

                    <p className="whitespace-pre-wrap">{message.text}</p>
                </div>
            </div>
        </div>
    );
};