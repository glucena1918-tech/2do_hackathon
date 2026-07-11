import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface LanguageCategoriesProps {
    payload: {
        categories: string[];
        items: { name: string; category: string }[];
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function LanguageCategories({ payload, onComplete }: LanguageCategoriesProps) {
    const { categories, items } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [currentItemIdx, setCurrentItemIdx] = useState(0);
    const [answers, setAnswers] = useState<boolean[]>([]); // true if correct, false if mistake
    const [feedback, setFeedback] = useState('');

    const handleClassify = (selectedCategory: string) => {
        const currentItem = items[currentItemIdx];
        const isCorrect = selectedCategory === currentItem.category;
        
        const newAnswers = [...answers, isCorrect];
        setAnswers(newAnswers);

        // Text-to-Speech feedback (brief and positive)
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = isCorrect ? '¡Bien!' : 'Siguiente';
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }

        // Go to next item or complete
        if (currentItemIdx + 1 < items.length) {
            setCurrentItemIdx(currentItemIdx + 1);
        } else {
            // Calculate final scores
            const correctCount = newAnswers.filter(a => a).length;
            const mistakes = newAnswers.filter(a => !a).length;
            const score = Math.round((correctCount / items.length) * 100);

            setPhase('result');
            if (score === 100) {
                setFeedback('¡Espectacular! Clasificaste todas las palabras a la perfección.');
            } else if (score > 60) {
                setFeedback('¡Muy buen trabajo! Tienes claros todos los conceptos.');
            } else {
                setFeedback('¡Cada día se aprende algo nuevo! Lo importante es seguir estimulando tu mente.');
            }

            setTimeout(() => {
                onComplete({ score, mistakes });
            }, 3500);
        }
    };

    const currentItem = items[currentItemIdx];

    return (
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'play' && currentItem && (
                <div className="flex flex-col gap-6 w-full text-center">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block text-left">
                        Clasifica esta palabra:
                    </span>

                    {/* Word display card */}
                    <div className="bg-sky-50/60 border-2 border-sky-100 rounded-3xl p-6 shadow-inner text-center animate-fade-in my-1">
                        <span className="text-xs font-bold text-sky-500 uppercase tracking-wider block">
                            Palabra:
                        </span>
                        <span className="text-4xl font-black text-sky-700 block mt-2 tracking-tight">
                            {currentItem.name}
                        </span>
                    </div>

                    <div className="flex justify-between items-center px-1">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                            ¿A qué grupo pertenece?
                        </span>
                        <span className="text-xs font-bold text-slate-400 bg-slate-50 border border-slate-100 px-3 py-1 rounded-full">
                            Progreso: {currentItemIdx + 1} / {items.length}
                        </span>
                    </div>

                    {/* Category Action Buttons */}
                    <div className="flex flex-col gap-3">
                        {categories.map((category, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => handleClassify(category)}
                                className="w-full py-5 px-6 rounded-3xl border-b-4 border-indigo-600 bg-indigo-500 hover:bg-indigo-600 text-white text-xl font-bold flex items-center justify-between transition-all active:translate-y-0.5 active:border-b-0 shadow-md shadow-indigo-100"
                            >
                                <span>{category}</span>
                                <ArrowRight size={22} />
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
