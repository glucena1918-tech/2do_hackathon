import React from 'react';
import { Lock, Award, Calendar, Compass, Sparkles, Medal, TrendingUp } from 'lucide-react';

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
        const iconSize = 26;
        
        switch (icon) {
            case 'award':
                return <Award size={iconSize} />;
            case 'calendar':
                return <Calendar size={iconSize} />;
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
        <div className={`p-4 rounded-3xl border-2 flex items-center gap-4 transition-all duration-200 ${
            isUnlocked 
                ? 'bg-amber-50/60 border-amber-100/60 shadow-sm' 
                : 'bg-slate-50/40 border-slate-100 text-slate-400'
        }`}>
            {/* Badge Icon */}
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                isUnlocked 
                    ? 'bg-amber-500 text-white shadow-amber-100 animate-pulse' 
                    : 'bg-slate-200 text-slate-400'
            }`}>
                {isUnlocked ? getIcon() : <Lock size={20} />}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col gap-0.5 min-w-0">
                <h3 className={`text-base font-black ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                    {name}
                </h3>
                <p className={`text-xs leading-normal font-medium ${isUnlocked ? 'text-slate-600' : 'text-slate-400'}`}>
                    {description}
                </p>
                {isUnlocked && unlockedAt && (
                    <span className="text-[10px] font-bold text-amber-600 mt-0.5">
                        Conseguido el {formatDate(unlockedAt)}
                    </span>
                )}
            </div>
        </div>
    );
}
