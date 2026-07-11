import React, { useEffect, useState } from 'react';
import AudioButton from './AudioButton';
import { HelpCircle } from 'lucide-react';

interface ExerciseContainerProps {
    title: string;
    categoryName: string;
    instructions: string;
    currentStep: number;
    totalSteps: number;
    children: React.ReactNode;
    onHelpClick?: () => void;
}

export default function ExerciseContainer({
    title,
    categoryName,
    instructions,
    currentStep,
    totalSteps,
    children,
    onHelpClick
}: ExerciseContainerProps) {
    const [seconds, setSeconds] = useState(0);

    // Increment timer gently
    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (totalSecs: number) => {
        const mins = Math.floor(totalSecs / 60);
        const secs = totalSecs % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const getCategoryColor = () => {
        switch (categoryName.toLowerCase()) {
            case 'memoria': return 'bg-sky-100 text-sky-700';
            case 'atención': return 'bg-emerald-100 text-emerald-700';
            case 'lenguaje': return 'bg-indigo-100 text-indigo-700';
            case 'velocidad': return 'bg-amber-100 text-amber-700';
            default: return 'bg-sky-100 text-sky-700';
        }
    };

    return (
        <div className="flex flex-col gap-5 flex-1 w-full max-w-md mx-auto">
            {/* Header info */}
            <div className="flex justify-between items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${getCategoryColor()}`}>
                    {categoryName}
                </span>

                <div className="flex items-center gap-3">
                    {/* Time (gentle representation) */}
                    <span className="text-xs font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full">
                        ⏱️ {formatTime(seconds)}
                    </span>
                    {/* Step indicator */}
                    <span className="text-xs font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full">
                        {currentStep} / {totalSteps}
                    </span>
                </div>
            </div>

            {/* Instruction Panel */}
            <div className="p-5 rounded-3xl border border-slate-100 bg-slate-50 flex gap-3 shadow-inner items-start">
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <h2 className="text-[15px] font-bold text-slate-400 uppercase tracking-wider">
                        {title}
                    </h2>
                    <p className="text-slate-700 text-lg font-bold leading-normal">
                        {instructions}
                    </p>
                </div>
                <AudioButton textToSpeak={instructions} />
            </div>

            {/* Main exercise interactive content */}
            <div className="flex-1 flex flex-col justify-center my-2 select-none min-h-[300px]">
                {children}
            </div>

            {/* Helper Bar */}
            {onHelpClick && (
                <div className="flex justify-center mt-3">
                    <button
                        type="button"
                        onClick={onHelpClick}
                        className="py-3 px-5 text-sm font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-2xl flex items-center gap-2 border border-slate-200 border-dashed"
                    >
                        <HelpCircle size={18} />
                        ¿Necesitas ayuda con este juego?
                    </button>
                </div>
            )}
        </div>
    );
}
