import React, { useEffect, useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles } from 'lucide-react';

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

    const handleToggleWord = (word: string) => {
        if (selections.includes(word)) {
            setSelections(selections.filter(w => w !== word));
        } else {
            // Optional: restrict max selections to the number of target words
            if (selections.length < words.length) {
                setSelections([...selections, word]);
            }
        }
    };

    const checkAnswer = () => {
        let correctCount = 0;
        let mistakes = 0;

        // Selections that are correct target words
        const correctSelections = selections.filter(w => words.includes(w));
        // Selections that are incorrect distractors
        const incorrectSelections = selections.filter(w => !words.includes(w));

        correctCount = correctSelections.length;
        mistakes = incorrectSelections.length;

        // Calculate score from 0 to 100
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
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'memorize' && (
                <div className="flex flex-col items-center gap-6 w-full py-2 text-center">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Memoriza las palabras:
                    </span>
                    
                    {/* Words Display */}
                    <div className="flex flex-wrap justify-center gap-3 py-4 w-full">
                        {words.map((word, idx) => (
                            <span 
                                key={idx} 
                                className="text-3xl font-black px-6 py-4 bg-sky-50 border-2 border-sky-100 text-sky-700 rounded-3xl shadow-sm tracking-tight"
                            >
                                {word}
                            </span>
                        ))}
                    </div>

                    {/* Countdown bar */}
                    <div className="w-full max-w-[200px] mt-2">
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
                <div className="flex flex-col gap-5 w-full text-center">
                    <div className="flex justify-between items-center px-1">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                            Selecciona las palabras que viste:
                        </span>
                        <span className="text-xs font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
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
                                    className={`py-5 px-4 text-xl font-bold rounded-3xl shadow-sm border-2 transition-all active:scale-95 flex items-center justify-center ${
                                        isSelected 
                                            ? 'bg-sky-500 border-sky-600 text-white shadow-md shadow-sky-100' 
                                            : 'bg-white border-slate-200 hover:border-sky-300 text-slate-700 active:bg-sky-50'
                                    }`}
                                >
                                    {word}
                                </button>
                            );
                        })}
                    </div>

                    {/* Action button */}
                    <div className="mt-4">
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
