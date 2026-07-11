import React, { useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles } from 'lucide-react';

interface AttentionSelectionProps {
    payload: {
        category: string;
        items: { item: string; match: boolean }[];
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function AttentionSelection({ payload, onComplete }: AttentionSelectionProps) {
    const { category, items } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
    const [feedback, setFeedback] = useState('');

    const handleToggleSelect = (index: number) => {
        if (selectedIndices.includes(index)) {
            setSelectedIndices(selectedIndices.filter(idx => idx !== index));
        } else {
            setSelectedIndices([...selectedIndices, index]);
        }
    };

    const checkAnswer = () => {
        let correctCount = 0;
        let mistakes = 0;
        const totalMatches = items.filter(i => i.match).length;

        items.forEach((item, index) => {
            const isSelected = selectedIndices.includes(index);
            if (isSelected) {
                if (item.match) {
                    correctCount++;
                } else {
                    mistakes++;
                }
            }
        });

        // Score based on matched items minus mistakes
        const percentage = totalMatches > 0 ? (correctCount / totalMatches) * 100 : 0;
        const score = Math.max(0, Math.round(percentage - (mistakes * 20)));

        setPhase('result');
        if (score === 100) {
            setFeedback('¡Fantástico! Seleccionaste exactamente los elementos correctos.');
        } else if (score > 60) {
            setFeedback('¡Muy bien hecho! Encontraste casi todos.');
        } else {
            setFeedback('¡Gran esfuerzo! Cada práctica ayuda a entrenar tu concentración.');
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    return (
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-5 w-full text-center">
                    <div className="text-center bg-sky-50 border border-sky-100 rounded-3xl p-4 shadow-inner">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block">
                            Categoría objetivo:
                        </span>
                        <span className="text-3xl font-black text-sky-600 block mt-1">
                            {category}
                        </span>
                    </div>

                    {/* Items Grid */}
                    <div className="grid grid-cols-2 gap-3 mt-2">
                        {items.map((itemObj, idx) => {
                            const isSelected = selectedIndices.includes(idx);
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleToggleSelect(idx)}
                                    className={`py-5 px-4 text-xl font-bold rounded-3xl shadow-sm border-2 transition-all active:scale-95 flex items-center justify-center ${
                                        isSelected 
                                            ? 'bg-sky-500 border-sky-600 text-white shadow-md shadow-sky-100' 
                                            : 'bg-white border-slate-200 hover:border-sky-300 text-slate-700 active:bg-sky-50'
                                    }`}
                                >
                                    {itemObj.item}
                                </button>
                            );
                        })}
                    </div>

                    {/* Action button */}
                    <div className="mt-4">
                        <LargeButton 
                            variant="primary" 
                            onClick={checkAnswer}
                            disabled={selectedIndices.length === 0}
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
