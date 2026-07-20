import React, { useEffect, useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles, Eye, Pause, Play } from 'lucide-react';

interface MemoryWordsProps {
    payload: {
        words: string[];
        exposure_seconds: number;
        options: string[];
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function MemoryWords({ payload, onComplete }: MemoryWordsProps) {
    const { words, exposure_seconds, options } = payload;
    // Increased base time (at least 20s) for accessibility
    const baseTime = Math.max(exposure_seconds * 2.5, 20);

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

    const handleToggleWord = (word: string) => {
        if (selections.includes(word)) {
            setSelections(selections.filter(w => w !== word));
        } else {
            if (selections.length < words.length) {
                setSelections([...selections, word]);
            }
        }
    };

    const checkAnswer = () => {
        let correctCount = 0;
        let mistakes = 0;

        const correctSelections = selections.filter(w => words.includes(w));
        const incorrectSelections = selections.filter(w => !words.includes(w));

        correctCount = correctSelections.length;
        mistakes = incorrectSelections.length;

        const score = Math.round((correctCount / words.length) * 100);

        setPhase('result');
        if (score === 100 && mistakes === 0) {
            setFeedback('¡Maravilloso! Recordaste todas las palabras correctamente.');
        } else if (score > 50) {
            setFeedback('¡Buen trabajo! Recordaste la mayoría de las palabras.');
        } else {
            setFeedback('¡Gracias por practicar! Cada sesión fortalece tu mente.');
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
                            Memoriza las palabras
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
                    
                    {/* Words Display */}
                    <div className="flex flex-wrap justify-center gap-3 py-4 w-full">
                        {words.map((word, idx) => (
                            <span 
                                key={idx} 
                                className="text-2xl font-black px-6 py-4 bg-brand-50 border-2 border-brand-200 text-brand-800 rounded-3xl shadow-sm tracking-tight"
                            >
                                {word}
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
                        ¡Ya las memoricé! Pasar al juego
                    </button>
                </div>
            )}

            {phase === 'recall' && (
                <div className="flex flex-col gap-5 w-full text-center animate-fade-in">
                    <div className="flex justify-between items-center px-1">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Selecciona las palabras que viste:
                        </span>
                        <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
                            {selections.length} de {words.length} elegidas
                        </span>
                    </div>

                    {/* Options selection grid */}
                    <div className="grid grid-cols-2 gap-3 mt-1">
                        {options.map((word, idx) => {
                            const isSelected = selections.includes(word);
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleToggleWord(word)}
                                    className={`py-5 px-4 text-xl font-bold rounded-3xl shadow-xs border-2 transition-all active:scale-95 flex items-center justify-center ${
                                        isSelected 
                                            ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand' 
                                            : 'bg-white border-slate-200 hover:border-brand-300 text-slate-700'
                                    }`}
                                >
                                    {word}
                                </button>
                            );
                        })}
                    </div>

                    {/* Action button */}
                    <div className="mt-3">
                        <LargeButton 
                            variant="primary" 
                            onClick={checkAnswer}
                            disabled={selections.length === 0}
                        >
                            Comprobar respuestas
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
