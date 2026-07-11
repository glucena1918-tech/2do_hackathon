import React from 'react';
import { Heart, Sparkles, Smile, Stars } from 'lucide-react';

interface MotivationMessageProps {
    message: string;
    type?: 'love' | 'star' | 'happy' | 'spark';
    className?: string;
}

export default function MotivationMessage({ 
    message, 
    type = 'happy', 
    className = '' 
}: MotivationMessageProps) {
    const getIcon = () => {
        switch (type) {
            case 'love':
                return <Heart className="fill-rose-500 text-rose-500 animate-bounce" size={24} />;
            case 'star':
                return <Stars className="text-amber-500 animate-pulse" size={24} />;
            case 'happy':
                return <Smile className="text-sky-500" size={24} />;
            case 'spark':
                return <Sparkles className="text-emerald-500" size={24} />;
            default:
                return <Smile className="text-sky-500" size={24} />;
        }
    };

    const getBgColor = () => {
        switch (type) {
            case 'love': return 'bg-rose-50 border-rose-100/60';
            case 'star': return 'bg-amber-50 border-amber-100/60';
            case 'happy': return 'bg-sky-50 border-sky-100/60';
            case 'spark': return 'bg-emerald-50 border-emerald-100/60';
            default: return 'bg-sky-50 border-sky-100/60';
        }
    };

    return (
        <div className={`p-5 rounded-3xl border-2 flex items-start gap-4 shadow-sm ${getBgColor()} ${className}`}>
            <div className="p-2.5 bg-white rounded-2xl shadow-sm shrink-0">
                {getIcon()}
            </div>
            <p className="text-slate-700 text-sm font-semibold leading-relaxed my-auto">
                "{message}"
            </p>
        </div>
    );
}
