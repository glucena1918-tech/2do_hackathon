import React from 'react';

interface ProgressCardProps {
    title: string;
    value: string;
    description?: string;
    icon?: React.ReactNode;
    color?: 'brand' | 'sage' | 'warm' | 'amber' | 'sky' | 'indigo' | 'coral';
}

const colorConfig: Record<string, { gradient: string; border: string; bg: string; shadow: string; text: string }> = {
    brand:  { gradient: 'from-brand-50 to-brand-100/50',  border: 'border-brand-100',  bg: 'bg-gradient-brand',  shadow: 'shadow-brand-200/30',  text: 'text-brand-700' },
    sage:   { gradient: 'from-sage-50 to-sage-100/50',    border: 'border-sage-100',    bg: 'bg-gradient-sage',   shadow: 'shadow-sage-200/30',   text: 'text-sage-700' },
    warm:   { gradient: 'from-warm-50 to-warm-100/50',    border: 'border-warm-100',    bg: 'bg-gradient-warm',   shadow: 'shadow-warm-200/30',   text: 'text-warm-700' },
    amber:  { gradient: 'from-amber-50 to-amber-100/50',  border: 'border-amber-100',   bg: 'bg-gradient-amber',  shadow: 'shadow-amber-200/30',  text: 'text-amber-700' },
    sky:    { gradient: 'from-sky-50 to-sky-100/50',      border: 'border-sky-100',      bg: 'bg-gradient-brand',  shadow: 'shadow-sky-200/30',    text: 'text-sky-700' },
    indigo: { gradient: 'from-indigo-50 to-indigo-100/50', border: 'border-indigo-100',  bg: 'bg-gradient-indigo', shadow: 'shadow-indigo-200/30', text: 'text-indigo-700' },
    coral:  { gradient: 'from-coral-50 to-coral-100/50',  border: 'border-coral-100',    bg: 'bg-gradient-to-r from-coral-400 to-coral-500', shadow: 'shadow-coral-200/30', text: 'text-coral-700' },
};

export default function ProgressCard({ title, value, description, icon, color = 'brand' }: ProgressCardProps) {
    const c = colorConfig[color] || colorConfig.brand;

    return (
        <div className={`stat-card bg-gradient-to-br ${c.gradient} border ${c.border} hover:${c.shadow}`}>
            <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        {title}
                    </span>
                    <span className={`text-2xl font-black tracking-tight ${c.text}`}>
                        {value}
                    </span>
                    {description && (
                        <p className="text-xs text-slate-500 font-medium mt-0.5 leading-relaxed">
                            {description}
                        </p>
                    )}
                </div>
                {icon && (
                    <div className={`w-11 h-11 rounded-2xl ${c.bg} flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
                        {icon}
                    </div>
                )}
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-white/20" />
        </div>
    );
}
