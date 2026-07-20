import React, { useState } from 'react';
import { Sparkles, Zap, HelpCircle } from 'lucide-react';

interface SpeedComparisonProps {
    payload: {
        question: string;
        options: { item: string; correct: boolean }[];
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function SpeedComparison({ payload, onComplete }: SpeedComparisonProps) {
    const { question, options } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [feedback, setFeedback] = useState('');
    const [isCorrect, setIsCorrect] = useState(false);

    const handleSelectOption = (correct: boolean, selectedText: string) => {
        const score = correct ? 100 : 0;
        const mistakes = correct ? 0 : 1;

        setIsCorrect(correct);
        setPhase('result');
        if (correct) {
            setFeedback('¡Correcto! Decisión rápida y acertada.');
        } else {
            const correctText = options.find(o => o.correct)?.item || '';
            setFeedback(`La respuesta lógica era: "${correctText}". ¡Buen intento!`);
        }

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = correct ? '¡Correcto!' : 'Buen intento';
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    // Alternate card colors for the options
    const optionStyles = [
        { bg: 'bg-gradient-to-br from-brand-400 to-brand-600', border: 'border-brand-700', shadow: 'shadow-brand-200/50' },
        { bg: 'bg-gradient-to-br from-warm-400 to-warm-600', border: 'border-warm-700', shadow: 'shadow-warm-200/50' },
        { bg: 'bg-gradient-to-br from-sage-400 to-sage-600', border: 'border-sage-700', shadow: 'shadow-sage-200/50' },
        { bg: 'bg-gradient-to-br from-indigo-400 to-indigo-600', border: 'border-indigo-700', shadow: 'shadow-indigo-200/50' },
    ];

    return (
        <div className="flex flex-col gap-5 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-5 w-full text-center animate-fade-in">
                    {/* Header */}
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full self-start flex items-center gap-1.5">
                        <Zap size={13} />
                        Comparación rápida
                    </span>

                    {/* Question card */}
                    <div className="glass-card border border-indigo-100/80 rounded-3xl p-5 shadow-xs min-h-[90px] flex items-center justify-center">
                        <div className="flex items-start gap-3">
                            <HelpCircle size={20} className="text-indigo-400 shrink-0 mt-0.5" />
                            <h2 className="text-xl font-bold text-slate-800 leading-relaxed text-center">
                                {question}
                            </h2>
                        </div>
                    </div>

                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left pl-1">
                        Toca el elemento correcto:
                    </span>

                    {/* Options Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        {options.map((option, idx) => {
                            const style = optionStyles[idx % optionStyles.length];
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleSelectOption(option.correct, option.item)}
                                    className={`aspect-[4/3] py-6 px-4 rounded-3xl border-b-4 ${style.bg} ${style.border} text-white text-2xl font-black flex items-center justify-center transition-all active:translate-y-0.5 active:border-b-0 shadow-lg ${style.shadow} hover:shadow-xl active:scale-[0.97]`}
                                >
                                    {option.item}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {phase === 'result' && (
                <div className="flex flex-col items-center gap-4 py-8 text-center animate-fade-in">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-in ${
                        isCorrect ? 'bg-gradient-sage text-white shadow-glow-sage' : 'bg-gradient-warm text-white shadow-glow-warm'
                    }`}>
                        <Sparkles size={32} />
                    </div>
                    <p className="text-xl font-bold text-slate-800 max-w-[280px]">
                        {feedback}
                    </p>
                </div>
            )}
        </div>
    );
}
