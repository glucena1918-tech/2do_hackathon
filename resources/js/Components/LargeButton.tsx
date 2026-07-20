import React from 'react';

interface LargeButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'sage' | 'warm' | 'danger';
    className?: string;
    disabled?: boolean;
    onClick?: () => void;
    type?: 'button' | 'submit';
}

const variantStyles: Record<string, string> = {
    primary: 'bg-gradient-brand text-white shadow-lg shadow-brand-200/50 hover:shadow-glow-brand',
    secondary: 'bg-white border-2 border-slate-200 text-slate-700 shadow-sm hover:bg-slate-50 hover:border-slate-300',
    sage: 'bg-gradient-sage text-white shadow-lg shadow-sage-200/50 hover:shadow-glow-sage',
    warm: 'bg-gradient-warm text-white shadow-lg shadow-warm-200/50 hover:shadow-glow-warm',
    danger: 'bg-gradient-to-r from-coral-500 to-coral-600 text-white shadow-lg shadow-coral-200/50 hover:shadow-glow-coral',
};

export default function LargeButton({ 
    children, 
    variant = 'primary', 
    className = '', 
    disabled = false,
    onClick,
    type = 'button'
}: LargeButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                w-full py-5 px-6 rounded-3xl text-xl font-bold
                flex items-center justify-center gap-3
                transition-all duration-300 active:scale-[0.97]
                disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
                ${variantStyles[variant] || variantStyles.primary}
                ${className}
            `}
        >
            {children}
        </button>
    );
}
