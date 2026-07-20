import React from 'react';
import { HelpCircle, ArrowLeft } from 'lucide-react';
import { router } from '@inertiajs/react';

interface ExerciseContainerProps {
    title: string;
    categoryName: string;
    instructions: string;
    currentStep: number;
    totalSteps: number;
    onHelpClick?: () => void;
    children: React.ReactNode;
}

const categoryColors: Record<string, { bg: string; text: string; bar: string }> = {
    'Memoria':    { bg: 'bg-brand-50',  text: 'text-brand-700',  bar: 'from-brand-400 to-brand-600' },
    'Atención':   { bg: 'bg-warm-50',   text: 'text-warm-700',   bar: 'from-warm-400 to-warm-600' },
    'Lenguaje':   { bg: 'bg-sage-50',   text: 'text-sage-700',   bar: 'from-sage-400 to-sage-600' },
    'Velocidad':  { bg: 'bg-indigo-50', text: 'text-indigo-700', bar: 'from-indigo-400 to-indigo-600' },
};

export default function ExerciseContainer({
    title,
    categoryName,
    instructions,
    currentStep,
    totalSteps,
    onHelpClick,
    children,
}: ExerciseContainerProps) {
    const colors = categoryColors[categoryName] || categoryColors['Memoria'];
    const progress = (currentStep / totalSteps) * 100;

    const handleGoBack = () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            router.visit(route('home'));
        }
    };

    return (
        <div className="flex flex-col gap-4 w-full animate-fade-in">
            {/* Progress Header with Back button */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleGoBack}
                        className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition-all border border-slate-200"
                        title="Volver atrás"
                    >
                        <ArrowLeft size={16} />
                        <span>Atrás</span>
                    </button>

                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${colors.bg} ${colors.text}`}>
                        {categoryName}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                        {currentStep}/{totalSteps}
                    </span>
                </div>

                {onHelpClick && (
                    <button
                        onClick={onHelpClick}
                        className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-brand-500 transition-colors flex items-center gap-1 text-xs font-semibold"
                        title="Ayuda"
                    >
                        <HelpCircle size={18} />
                        <span>Ayuda</span>
                    </button>
                )}
            </div>

            {/* Animated Progress Bar */}
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full bg-gradient-to-r ${colors.bar} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Exercise Title */}
            <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                    {title}
                </h2>
                <p className="text-slate-500 text-sm font-medium mt-1 leading-relaxed">
                    {instructions}
                </p>
            </div>

            {/* Exercise Content */}
            <div className="flex-1 glass-card rounded-3xl p-5 border border-white/60 shadow-sm">
                {children}
            </div>
        </div>
    );
}
