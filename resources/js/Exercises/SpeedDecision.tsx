import React, { useState } from 'react';
import { Sparkles, ThumbsUp, ThumbsDown, Zap, MessageCircle } from 'lucide-react';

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
    const [isCorrect, setIsCorrect] = useState(false);

    const handleAnswer = (answer: boolean) => {
        const wasCorrect = answer === correct;
        const score = wasCorrect ? 100 : 0;
        const mistakes = wasCorrect ? 0 : 1;

        setIsCorrect(wasCorrect);
        setPhase('result');
        if (wasCorrect) {
            setFeedback('¡Correcto! Una decisión rápida y acertada.');
        } else {
            setFeedback(`La afirmación era ${correct ? 'Verdadera' : 'Falsa'}. ¡Buen intento!`);
        }

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = wasCorrect ? '¡Correcto!' : 'Buen intento';
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    return (
        <div className="flex flex-col gap-5 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-5 w-full text-center animate-fade-in">
                    {/* Header */}
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full self-start flex items-center gap-1.5">
                        <Zap size={13} />
                        Verdadero o Falso
                    </span>

                    {/* Statement card */}
                    <div className="glass-card border border-indigo-100/80 rounded-3xl p-6 shadow-xs min-h-[120px] flex items-center justify-center">
                        <div className="flex flex-col items-center gap-2">
                            <MessageCircle size={20} className="text-indigo-400" />
                            <h2 className="text-xl font-bold text-slate-800 leading-relaxed text-center">
                                "{statement}"
                            </h2>
                        </div>
                    </div>

                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left pl-1">
                        ¿Esta afirmación es verdadera o falsa?
                    </span>

                    {/* Verdict Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                        {/* Verdadero */}
                        <button
                            type="button"
                            onClick={() => handleAnswer(true)}
                            className="aspect-[4/3] py-6 px-4 rounded-3xl border-b-4 border-sage-700 bg-gradient-to-br from-sage-400 to-sage-600 hover:from-sage-500 hover:to-sage-700 text-white text-2xl font-black flex flex-col items-center justify-center gap-2.5 transition-all active:translate-y-0.5 active:border-b-0 shadow-lg shadow-sage-200/50 active:scale-[0.97]"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                                <ThumbsUp size={28} />
                            </div>
                            <span>Verdadero</span>
                        </button>

                        {/* Falso */}
                        <button
                            type="button"
                            onClick={() => handleAnswer(false)}
                            className="aspect-[4/3] py-6 px-4 rounded-3xl border-b-4 border-coral-700 bg-gradient-to-br from-coral-400 to-coral-600 hover:from-coral-500 hover:to-coral-700 text-white text-2xl font-black flex flex-col items-center justify-center gap-2.5 transition-all active:translate-y-0.5 active:border-b-0 shadow-lg shadow-coral-200/50 active:scale-[0.97]"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                                <ThumbsDown size={28} />
                            </div>
                            <span>Falso</span>
                        </button>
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
