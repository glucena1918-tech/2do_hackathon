import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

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

    const handleSelectOption = (correct: boolean, selectedText: string) => {
        const score = correct ? 100 : 0;
        const mistakes = correct ? 0 : 1;

        setPhase('result');
        if (correct) {
            setFeedback('¡Correcto! Decisión muy acertada.');
        } else {
            const correctText = options.find(o => o.correct)?.item || '';
            setFeedback(`La respuesta lógica era: "${correctText}". ¡Buen intento!`);
        }

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = correct ? '¡Correcto!' : 'Intentado';
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    return (
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-6 w-full text-center">
                    {/* Question card */}
                    <div className="bg-amber-50 border border-amber-100 rounded-3xl p-5 shadow-inner min-h-[90px] flex items-center justify-center">
                        <h2 className="text-xl font-bold text-slate-700 leading-normal text-center">
                            {question}
                        </h2>
                    </div>

                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider text-left pl-1">
                        Toca el elemento correcto:
                    </span>

                    {/* Options Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {options.map((option, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => handleSelectOption(option.correct, option.item)}
                                className="aspect-[4/3] py-6 px-4 rounded-3xl border-b-4 border-amber-600 bg-amber-500 hover:bg-amber-600 text-white text-2xl font-black flex items-center justify-center transition-all active:translate-y-0.5 active:border-b-0 shadow-md shadow-amber-100/50"
                            >
                                {option.item}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {phase === 'result' && (
                <div className="flex flex-col items-center gap-4 py-8 text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center shadow-sm">
                        <Sparkles size={32} className="animate-spin" style={{ animationDuration: '4s' }} />
                    </div>
                    <p className="text-xl font-bold text-slate-700 max-w-[280px]">
                        {feedback}
                    </p>
                </div>
            )}
        </div>
    );
}
