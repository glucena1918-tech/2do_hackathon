import React from 'react';
import { Lock, Award, Calendar, Compass, Sparkles, Medal, TrendingUp, CheckCircle2 } from 'lucide-react';

interface AchievementBadgeProps {
    name: string;
    description: string;
    icon: string;
    unlockedAt?: string | null;
}

export default function AchievementBadge({
    name,
    description,
    icon,
    unlockedAt
}: AchievementBadgeProps) {
    const isUnlocked = !!unlockedAt;

    const getIcon = () => {
        const iconSize = 24;
        
        switch (icon) {
            case 'award':
                return <Award size={iconSize} />;
            case 'calendar':
            case 'calendar-days':
                return <Calendar size={iconSize} />;
            case 'compass':
                return <Compass size={iconSize} />;
            case 'sparkles':
                return <Sparkles size={iconSize} />;
            case 'medal':
                return <Medal size={iconSize} />;
            case 'trending-up':
                return <TrendingUp size={iconSize} />;
            default:
                return <Award size={iconSize} />;
        }
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className={`relative overflow-hidden p-4 rounded-3xl border-2 transition-all duration-300 ${
            isUnlocked 
                ? 'bg-gradient-to-r from-warm-50 via-amber-50 to-warm-50 border-warm-100 shadow-sm hover:shadow-glow-warm' 
                : 'bg-slate-50/60 border-slate-100/80 text-slate-400 opacity-75'
        }`}>
            <div className="flex items-center gap-4 relative z-10">
                {/* Badge Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isUnlocked 
                        ? 'bg-gradient-warm text-white shadow-glow-warm scale-105' 
                        : 'bg-slate-200/80 text-slate-400'
                }`}>
                    {isUnlocked ? getIcon() : <Lock size={20} />}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                        <h3 className={`text-base font-bold ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                            {name}
                        </h3>
                        {isUnlocked && (
                            <CheckCircle2 size={16} className="text-warm-500 shrink-0" />
                        )}
                    </div>
                    <p className={`text-xs leading-relaxed font-medium ${isUnlocked ? 'text-slate-600' : 'text-slate-400'}`}>
                        {description}
                    </p>
                    {isUnlocked && unlockedAt && (
                        <span className="text-[10px] font-bold text-warm-600 mt-1">
                            Conseguido el {formatDate(unlockedAt)}
                        </span>
                    )}
                </div>
            </div>

            {/* Subtle decorative glow for unlocked badges */}
            {isUnlocked && (
                <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-warm-200/20 pointer-events-none" />
            )}
        </div>
    );
}
