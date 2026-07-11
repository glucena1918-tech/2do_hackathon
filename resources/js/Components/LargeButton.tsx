import React from 'react';

interface LargeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
    children: React.ReactNode;
}

export default function LargeButton({ 
    variant = 'primary', 
    children, 
    className = '', 
    disabled, 
    ...props 
}: LargeButtonProps) {
    const getVariantClasses = () => {
        if (disabled) {
            return 'bg-slate-200 text-slate-400 border-slate-250 cursor-not-allowed';
        }
        
        switch (variant) {
            case 'primary':
                return 'bg-sky-500 hover:bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-100/50 hover:shadow-lg active:bg-sky-700';
            case 'secondary':
                return 'bg-white hover:bg-slate-50 text-slate-700 border-slate-250 hover:border-slate-350 active:bg-slate-100';
            case 'success':
                return 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-100/50 hover:shadow-lg active:bg-emerald-700';
            case 'danger':
                return 'bg-rose-500 hover:bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-100/50 hover:shadow-lg active:bg-rose-700';
            case 'warning':
                return 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-100/50 hover:shadow-lg active:bg-amber-700';
            default:
                return 'bg-sky-500 hover:bg-sky-600 text-white border-sky-600';
        }
    };

    return (
        <button
            disabled={disabled}
            className={`w-full py-5 px-6 rounded-3xl border-b-4 text-xl font-bold flex items-center justify-center gap-3 transition-all duration-200 active:translate-y-0.5 active:border-b-0 outline-none focus:ring-4 focus:ring-sky-500/20 select-none ${getVariantClasses()} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
