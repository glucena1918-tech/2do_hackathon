import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle, Layers } from 'lucide-react';

interface LanguageCategoriesProps {
    payload: {
        categories: string[];
        items: { name: string; category: string }[];
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

const categoryColorMap: Record<number, { bg: string; border: string; hover: string; text: string; icon: string }> = {
    0: { bg: 'bg-brand-500', border: 'border-brand-600', hover: 'hover:bg-brand-600', text: 'text-white', icon: 'bg-brand-400' },
    1: { bg: 'bg-sage-500', border: 'border-sage-600', hover: 'hover:bg-sage-600', text: 'text-white', icon: 'bg-sage-400' },
    2: { bg: 'bg-warm-500', border: 'border-warm-600', hover: 'hover:bg-warm-600', text: 'text-white', icon: 'bg-warm-400' },
    3: { bg: 'bg-indigo-500', border: 'border-indigo-600', hover: 'hover:bg-indigo-600', text: 'text-white', icon: 'bg-indigo-400' },
};

export default function LanguageCategories({ payload, onComplete }: LanguageCategoriesProps) {
    const { categories, items } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [currentItemIdx, setCurrentItemIdx] = useState(0);
    const [answers, setAnswers] = useState<boolean[]>([]);
    const [feedback, setFeedback] = useState('');
    const [lastAnswer, setLastAnswer] = useState<'correct' | 'wrong' | null>(null);

    const handleClassify = (selectedCategory: string) => {
        const currentItem = items[currentItemIdx];
        const isCorrect = selectedCategory === currentItem.category;
        
        const newAnswers = [...answers, isCorrect];
        setAnswers(newAnswers);
        setLastAnswer(isCorrect ? 'correct' : 'wrong');

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = isCorrect ? '¡Bien!' : 'Siguiente';
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }

        // Brief flash then next
        setTimeout(() => {
            setLastAnswer(null);
            
            if (currentItemIdx + 1 < items.length) {
                setCurrentItemIdx(currentItemIdx + 1);
            } else {
                const correctCount = newAnswers.filter(a => a).length;
                const mistakes = newAnswers.filter(a => !a).length;
                const score = Math.round((correctCount / items.length) * 100);

                setPhase('result');
                if (score === 100) {
                    setFeedback('¡Espectacular! Clasificaste todas las palabras a la perfección.');
                } else if (score > 60) {
                    setFeedback('¡Muy buen trabajo! Tienes claros los conceptos.');
                } else {
                    setFeedback('¡Cada día se aprende algo nuevo! Lo importante es seguir estimulando tu mente.');
                }

                setTimeout(() => {
                    onComplete({ score, mistakes });
                }, 3500);
            }
        }, 600);
    };

    const currentItem = items[currentItemIdx];

    return (
        <div className="flex flex-col gap-5 items-center w-full">
            {phase === 'play' && currentItem && (
                <div className="flex flex-col gap-5 w-full text-center animate-fade-in">
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-sage-600 uppercase tracking-widest bg-sage-50 px-3 py-1 rounded-full flex items-center gap-1.5">
                            <Layers size={13} />
                            Clasifica
                        </span>
                        <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                            {currentItemIdx + 1} / {items.length}
                        </span>
                    </div>

                    {/* Word display card */}
                    <div className={`relative overflow-hidden rounded-3xl p-6 shadow-xs text-center transition-all duration-300 ${
                        lastAnswer === 'correct' ? 'bg-sage-50 border-2 border-sage-300' :
                        lastAnswer === 'wrong' ? 'bg-coral-50 border-2 border-coral-200' :
                        'glass-card border-2 border-slate-100'
                    }`}>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                            ¿Dónde va esta palabra?
                        </span>
                        <span className="text-4xl font-black text-slate-900 block mt-2 tracking-tight">
                            {currentItem.name}
                        </span>
                        {lastAnswer && (
                            <div className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center animate-bounce-in ${
                                lastAnswer === 'correct' ? 'bg-sage-500 text-white' : 'bg-coral-400 text-white'
                            }`}>
                                {lastAnswer === 'correct' ? <CheckCircle size={16} /> : <span className="text-sm font-black">✕</span>}
                            </div>
                        )}
                    </div>

                    {/* Progress dots */}
                    <div className="flex justify-center gap-1.5 mt-1">
                        {items.map((_, idx) => (
                            <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${
                                idx < currentItemIdx 
                                    ? (answers[idx] ? 'w-6 bg-sage-400' : 'w-6 bg-coral-300')
                                    : idx === currentItemIdx 
                                        ? 'w-6 bg-brand-400 animate-pulse' 
                                        : 'w-3 bg-slate-200'
                            }`} />
                        ))}
                    </div>

                    {/* Category Action Buttons */}
                    <div className="flex flex-col gap-2.5 mt-1">
                        {categories.map((category, idx) => {
                            const colors = categoryColorMap[idx % 4];
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleClassify(category)}
                                    className={`w-full py-5 px-5 rounded-3xl border-b-4 ${colors.bg} ${colors.border} ${colors.hover} ${colors.text} text-xl font-bold flex items-center justify-between transition-all active:translate-y-0.5 active:border-b-0 shadow-md`}
                                >
                                    <span className="flex items-center gap-3">
                                        <span className={`w-8 h-8 ${colors.icon} rounded-xl flex items-center justify-center text-sm font-black`}>
                                            {String.fromCharCode(65 + idx)}
                                        </span>
                                        {category}
                                    </span>
                                    <ArrowRight size={20} className="opacity-60" />
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {phase === 'result' && (
                <div className="flex flex-col items-center gap-4 py-8 text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-sage text-white flex items-center justify-center shadow-glow-sage animate-bounce-in">
                        <Sparkles size={32} />
                    </div>
                    <p className="text-xl font-bold text-slate-800 max-w-[280px]">
                        {feedback}
                    </p>
                    {/* Show summary dots */}
                    <div className="flex justify-center gap-1.5 mt-2">
                        {answers.map((correct, idx) => (
                            <div key={idx} className={`w-3 h-3 rounded-full ${correct ? 'bg-sage-400' : 'bg-coral-300'}`} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
