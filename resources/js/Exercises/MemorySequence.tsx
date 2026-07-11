import React, { useEffect, useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles, RefreshCw } from 'lucide-react';

interface MemorySequenceProps {
    payload: {
        sequence: string[];
        exposure_seconds: number;
        options: string[];
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function MemorySequence({ payload, onComplete }: MemorySequenceProps) {
    const { sequence, exposure_seconds, options } = payload;
    const [phase, setPhase] = useState<'memorize' | 'recall' | 'result'>('memorize');
    const [countdown, setCountdown] = useState(exposure_seconds);
    const [selections, setSelections] = useState<string[]>([]);
    const [feedback, setFeedback] = useState('');

    // Memorization countdown timer
    useEffect(() => {
        if (phase !== 'memorize') return;
        
        if (countdown <= 0) {
            setPhase('recall');
            return;
        }

        const timer = setTimeout(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown, phase]);

    const handleSelectOption = (emoji: string) => {
        if (selections.length >= sequence.length) return;
        setSelections([...selections, emoji]);
    };

    const handleRemoveSelection = (index: number) => {
        const newSelections = [...selections];
        newSelections.splice(index, 1);
        setSelections(newSelections);
    };

    const checkAnswer = () => {
        let correctCount = 0;
        let mistakes = 0;

        for (let i = 0; i < sequence.length; i++) {
            if (selections[i] === sequence[i]) {
                correctCount++;
            } else {
                mistakes++;
            }
        }

        // Calculate score from 0 to 100
        const score = Math.round((correctCount / sequence.length) * 100);
        
        setPhase('result');
        if (score === 100) {
            setFeedback('¡Excelente trabajo! Recordaste la secuencia completa.');
        } else if (score > 0) {
            setFeedback('¡Buen intento! Recordaste una parte de la secuencia.');
        } else {
            setFeedback('Lo importante es seguir intentándolo. ¡Cada práctica cuenta!');
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    return (
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'memorize' && (
                <div className="flex flex-col items-center gap-6 w-full py-4 text-center">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Memoriza la secuencia:
                    </span>
                    
                    {/* Emojis Display */}
                    <div className="flex justify-center gap-4 py-4 animate-bounce">
                        {sequence.map((emoji, idx) => (
                            <span 
                                key={idx} 
                                className="text-6xl p-5 bg-sky-50 border-2 border-sky-100 rounded-3xl shadow-sm"
                            >
                                {emoji}
                            </span>
                        ))}
                    </div>

                    {/* Countdown bar */}
                    <div className="w-full max-w-[200px] mt-4">
                        <div className="text-lg font-black text-sky-600 mb-1">
                            {countdown} segundos
                        </div>
                        <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden border border-slate-200">
                            <div 
                                className="bg-sky-500 h-full transition-all duration-1000 ease-linear"
                                style={{ width: `${(countdown / exposure_seconds) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            )}

            {phase === 'recall' && (
                <div className="flex flex-col gap-6 w-full text-center">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Reordena la secuencia:
                    </span>

                    {/* User selections display */}
                    <div className="flex justify-center gap-3 min-h-[96px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-4 items-center">
                        {selections.length === 0 ? (
                            <span className="text-slate-400 font-semibold text-base">Toca los emojis de abajo en orden</span>
                        ) : (
                            selections.map((emoji, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleRemoveSelection(idx)}
                                    title="Quitar"
                                    className="text-4xl p-2 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-rose-50 hover:border-rose-200 hover:text-rose-500 transition-all"
                                >
                                    {emoji}
                                </button>
                            ))
                        )}
                    </div>

                    {/* Options selection grid */}
                    <div className="grid grid-cols-5 gap-2 mt-2">
                        {options.map((emoji, idx) => {
                            // Can click multiple times if needed, or count how many times it was selected
                            const selectCount = selections.filter(s => s === emoji).length;
                            const maxSelect = sequence.filter(s => s === emoji).length;
                            const isUsed = selectCount >= maxSelect;

                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    disabled={isUsed}
                                    onClick={() => handleSelectOption(emoji)}
                                    className={`py-3 text-4xl rounded-2xl shadow-sm border transition-all active:scale-95 flex items-center justify-center ${
                                        isUsed 
                                            ? 'bg-slate-100 border-slate-200 text-slate-350 cursor-not-allowed opacity-40' 
                                            : 'bg-white border-slate-200 hover:border-sky-300 text-slate-700 active:bg-sky-50'
                                    }`}
                                >
                                    {emoji}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex gap-3 mt-4">
                        <button
                            type="button"
                            onClick={() => setSelections([])}
                            className="py-3 px-5 text-sm font-bold text-slate-500 hover:text-slate-700 border border-slate-200 rounded-2xl flex items-center gap-1.5 active:scale-95 transition-all"
                        >
                            <RefreshCw size={16} />
                            Limpiar todo
                        </button>

                        <LargeButton 
                            variant="primary" 
                            onClick={checkAnswer}
                            disabled={selections.length < sequence.length}
                        >
                            Comprobar
                        </LargeButton>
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
