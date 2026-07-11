import React from 'react';

interface ProgressCardProps {
    title: string;
    value: string | number;
    description: string;
    icon: React.ReactNode;
    color?: 'sky' | 'emerald' | 'indigo' | 'amber';
}

export default function ProgressCard({ 
    title, 
    value, 
    description, 
    icon, 
    color = 'sky' 
}: ProgressCardProps) {
    const getColorClasses = () => {
        switch (color) {
            case 'sky':
                return {
                    bg: 'bg-sky-50/60 border-sky-100/60',
                    iconBg: 'bg-sky-500 text-white shadow-sky-100',
                    text: 'text-sky-600',
                };
            case 'emerald':
                return {
                    bg: 'bg-emerald-50/60 border-emerald-100/60',
                    iconBg: 'bg-emerald-500 text-white shadow-emerald-100',
                    text: 'text-emerald-600',
                };
            case 'indigo':
                return {
                    bg: 'bg-indigo-50/60 border-indigo-100/60',
                    iconBg: 'bg-indigo-500 text-white shadow-indigo-100',
                    text: 'text-indigo-600',
                };
            case 'amber':
                return {
                    bg: 'bg-amber-50/60 border-amber-100/60',
                    iconBg: 'bg-amber-500 text-white shadow-amber-100',
                    text: 'text-amber-600',
                };
            default:
                return {
                    bg: 'bg-sky-50/60 border-sky-100/60',
                    iconBg: 'bg-sky-500 text-white shadow-sky-100',
                    text: 'text-sky-600',
                };
        }
    };

    const classes = getColorClasses();

    return (
        <div className={`p-5 rounded-3xl border-2 flex items-start gap-4 transition-all duration-200 hover:shadow-md hover:translate-y-[-1px] ${classes.bg}`}>
            <div className={`p-3.5 rounded-2xl shadow-md ${classes.iconBg} shrink-0`}>
                {icon}
            </div>
            
            <div className="flex-1 flex flex-col gap-1 min-w-0">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {title}
                </span>
                <span className="text-3xl font-black text-slate-800 tracking-tight leading-none">
                    {value}
                </span>
                <p className="text-slate-600 text-xs font-medium leading-relaxed mt-1">
                    {description}
                </p>
            </div>
        </div>
    );
}
