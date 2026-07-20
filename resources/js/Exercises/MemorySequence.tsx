import React, { useEffect, useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles, RefreshCw, Eye, Pause, Play } from 'lucide-react';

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
    // Increased base memorization time (at least 15s) for motor/cognitive accessibility
    const baseTime = Math.max(exposure_seconds * 2.5, 15);

    const [phase, setPhase] = useState<'memorize' | 'recall' | 'result'>('memorize');
    const [countdown, setCountdown] = useState(baseTime);
    const [isPaused, setIsPaused] = useState(false);
    const [selections, setSelections] = useState<string[]>([]);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        if (phase !== 'memorize' || isPaused) return;
        
        if (countdown <= 0) {
            setPhase('recall');
            return;
        }

        const timer = setTimeout(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown, phase, isPaused]);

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
        <div className="flex flex-col gap-5 items-center w-full">
            {phase === 'memorize' && (
                <div className="flex flex-col items-center gap-5 w-full py-2 text-center animate-fade-in">
                    <div className="flex items-center justify-between w-full">
                        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full flex items-center gap-1.5">
                            <Eye size={14} />
                            Memoriza la secuencia
                        </span>

                        {/* PAUSE COUNTDOWN BUTTON */}
                        <button
                            type="button"
                            onClick={() => setIsPaused(!isPaused)}
                            className={`px-3.5 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 ${
                                isPaused 
                                    ? 'bg-amber-50 border-amber-300 text-amber-700 shadow-sm animate-pulse'
                                    : 'bg-white border-slate-250 text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            {isPaused ? <Play size={14} /> : <Pause size={14} />}
                            {isPaused ? 'Reanudar' : 'Pausar tiempo'}
                        </button>
                    </div>

                    {/* Emojis Display */}
                    <div className="flex justify-center gap-3 py-4">
                        {sequence.map((emoji, idx) => (
                            <span 
                                key={idx} 
                                className={`text-5xl p-4 bg-gradient-brand text-white rounded-3xl shadow-glow-brand transition-all ${
                                    isPaused ? 'opacity-80 scale-95' : 'animate-pulse-gentle'
                                }`}
                            >
                                {emoji}
                            </span>
                        ))}
                    </div>

                    {/* Countdown bar */}
                    <div className="w-full max-w-[240px] mt-1">
                        <div className="flex justify-between items-center text-xs font-bold text-brand-600 mb-1.5">
                            <span>{countdown} segundos</span>
                            {isPaused && <span className="text-amber-600 font-extrabold">(Pausado)</span>}
                        </div>
                        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                            <div 
                                className={`h-full transition-all duration-1000 ease-linear rounded-full ${
                                    isPaused ? 'bg-amber-400' : 'bg-gradient-brand'
                                }`}
                                style={{ width: `${(countdown / baseTime) * 100}%` }}
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setPhase('recall')}
                        className="py-2.5 px-5 bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold rounded-2xl transition-all border border-brand-200 mt-1"
                    >
                        ¡Ya me la sé! Pasar al juego
                    </button>
                </div>
            )}

            {phase === 'recall' && (
                <div className="flex flex-col gap-5 w-full text-center animate-fade-in">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Reordena la secuencia
                    </span>

                    {/* User selections display */}
                    <div className="flex justify-center gap-3 min-h-[88px] glass-card border-2 border-dashed border-slate-200/80 rounded-3xl p-3 items-center">
                        {selections.length === 0 ? (
                            <span className="text-slate-400 font-semibold text-sm">Toca los emojis de abajo en orden</span>
                        ) : (
                            selections.map((emoji, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleRemoveSelection(idx)}
                                    title="Quitar"
                                    className="text-3xl p-2.5 bg-white border-2 border-brand-200 rounded-2xl shadow-sm hover:bg-coral-50 hover:border-coral-200 transition-all active:scale-90"
                                >
                                    {emoji}
                                </button>
                            ))
                        )}
                    </div>

                    {/* Options selection grid */}
                    <div className="grid grid-cols-5 gap-2 mt-1">
                        {options.map((emoji, idx) => {
                            const selectCount = selections.filter(s => s === emoji).length;
                            const maxSelect = sequence.filter(s => s === emoji).length;
                            const isUsed = selectCount >= maxSelect;

                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    disabled={isUsed}
                                    onClick={() => handleSelectOption(emoji)}
                                    className={`py-3 text-3xl rounded-2xl shadow-xs border-2 transition-all active:scale-95 flex items-center justify-center ${
                                        isUsed 
                                            ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed opacity-40' 
                                            : 'bg-white border-slate-200 hover:border-brand-400 hover:bg-brand-50/50 text-slate-700'
                                    }`}
                                >
                                    {emoji}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex gap-3 mt-3">
                        <button
                            type="button"
                            onClick={() => setSelections([])}
                            className="py-3 px-4 text-xs font-bold text-slate-500 hover:text-slate-700 border border-slate-200 rounded-2xl flex items-center gap-1.5 active:scale-95 transition-all bg-white"
                        >
                            <RefreshCw size={14} />
                            Limpiar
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
                    <div className="w-16 h-16 rounded-2xl bg-gradient-brand text-white flex items-center justify-center shadow-glow-brand animate-bounce-in">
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
