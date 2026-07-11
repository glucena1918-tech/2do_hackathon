import React, { useState } from 'react';
import { Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react';

interface SpeedDecisionProps {
    payload: {
        statement: string;
        correct: boolean;
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function SpeedDecision({ payload, onComplete }: SpeedDecisionProps) {
    const { statement, correct } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [feedback, setFeedback] = useState('');

    const handleAnswer = (answer: boolean) => {
        const isCorrect = answer === correct;
        const score = isCorrect ? 100 : 0;
        const mistakes = isCorrect ? 0 : 1;

        setPhase('result');
        if (isCorrect) {
            setFeedback('¡Correcto! Una decisión rápida y acertada.');
        } else {
            setFeedback(`La afirmación era ${correct ? 'Verdadera' : 'Falsa'}. ¡Buen intento!`);
        }

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = isCorrect ? '¡Correcto!' : 'Intentado';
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
                    {/* Statement card */}
                    <div className="bg-amber-50 border border-amber-100 rounded-3xl p-6 shadow-inner min-h-[120px] flex items-center justify-center">
                        <h2 className="text-xl font-bold text-slate-700 leading-relaxed text-center">
                            "{statement}"
                        </h2>
                    </div>

                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider text-left pl-1">
                        ¿Esta afirmación es verdadera o falsa?
                    </span>

                    {/* Verdict Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Verdadero */}
                        <button
                            type="button"
                            onClick={() => handleAnswer(true)}
                            className="aspect-[4/3] py-6 px-4 rounded-3xl border-b-4 border-emerald-600 bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-black flex flex-col items-center justify-center gap-2 transition-all active:translate-y-0.5 active:border-b-0 shadow-md shadow-emerald-100"
                        >
                            <ThumbsUp size={32} />
                            Verdadero
                        </button>

                        {/* Falso */}
                        <button
                            type="button"
                            onClick={() => handleAnswer(false)}
                            className="aspect-[4/3] py-6 px-4 rounded-3xl border-b-4 border-rose-600 bg-rose-500 hover:bg-rose-600 text-white text-2xl font-black flex flex-col items-center justify-center gap-2 transition-all active:translate-y-0.5 active:border-b-0 shadow-md shadow-rose-100"
                        >
                            <ThumbsDown size={32} />
                            Falso
                        </button>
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
