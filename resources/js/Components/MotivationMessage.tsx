import React from 'react';
import { Heart, Star, Sparkles, Sun } from 'lucide-react';

interface MotivationMessageProps {
    message: string;
    type?: 'love' | 'star' | 'sparkle' | 'sun';
}

const typeConfig = {
    love:    { Icon: Heart,    gradient: 'from-pink-50 via-rose-50 to-pink-50', border: 'border-pink-100/60', iconBg: 'bg-gradient-to-br from-pink-400 to-rose-500', iconColor: 'text-white' },
    star:    { Icon: Star,     gradient: 'from-amber-50 via-yellow-50 to-amber-50', border: 'border-amber-100/60', iconBg: 'bg-gradient-amber', iconColor: 'text-white' },
    sparkle: { Icon: Sparkles, gradient: 'from-brand-50 via-sky-50 to-brand-50', border: 'border-brand-100/60', iconBg: 'bg-gradient-brand', iconColor: 'text-white' },
    sun:     { Icon: Sun,      gradient: 'from-warm-50 via-orange-50 to-warm-50', border: 'border-warm-100/60', iconBg: 'bg-gradient-warm', iconColor: 'text-white' },
};

export default function MotivationMessage({ message, type = 'love' }: MotivationMessageProps) {
    const config = typeConfig[type] || typeConfig.love;
    const { Icon } = config;

    return (
        <div className={`relative overflow-hidden bg-gradient-to-r ${config.gradient} border ${config.border} rounded-3xl p-5 flex items-start gap-4 shadow-sm`}>
            <div className={`w-10 h-10 rounded-2xl ${config.iconBg} flex items-center justify-center shadow-sm flex-shrink-0 animate-pulse-gentle`}>
                <Icon size={18} className={config.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Mensaje del día
                </span>
                <p className="text-slate-700 text-sm font-semibold leading-relaxed mt-1">
                    {message || 'Cada sesión es un paso hacia una mente más activa. ¡Tú puedes!'}
                </p>
            </div>
            {/* Decorative circle */}
            <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-white/30" />
        </div>
    );
}
