import React, { useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles, Eye, CheckCircle } from 'lucide-react';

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
    const [isFullyCorrect, setIsFullyCorrect] = useState(false);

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

        setIsFullyCorrect(score === 100);
        setPhase('result');
        if (score === 100) {
            setFeedback('¡Fantástico! Seleccionaste exactamente los elementos correctos.');
        } else if (score > 60) {
            setFeedback('¡Muy bien hecho! Encontraste casi todos.');
        } else {
            setFeedback('¡Gran esfuerzo! Cada práctica ayuda a entrenar tu concentración.');
        }

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = score === 100 ? '¡Excelente!' : '¡Buen trabajo!';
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
                    <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full self-start flex items-center gap-1.5">
                        <Eye size={13} />
                        Selección por categoría
                    </span>

                    {/* Category display target */}
                    <div className="text-center bg-gradient-brand text-white border border-brand-100 rounded-3xl p-5 shadow-glow-brand relative overflow-hidden">
                        <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest block relative z-10">
                            Busca elementos de la categoría:
                        </span>
                        <span className="text-3xl font-black block mt-1 relative z-10 tracking-tight">
                            {category}
                        </span>
                        <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-white/10 z-0" />
                    </div>

                    <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Toca para seleccionar:
                        </span>
                        <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
                            {selectedIndices.length} seleccionados
                        </span>
                    </div>

                    {/* Items Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        {items.map((itemObj, idx) => {
                            const isSelected = selectedIndices.includes(idx);
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleToggleSelect(idx)}
                                    className={`py-5 px-4 text-xl font-bold rounded-3xl shadow-sm border-2 transition-all duration-200 active:scale-95 flex items-center justify-center relative ${
                                        isSelected 
                                            ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand' 
                                            : 'bg-white border-slate-200 hover:border-brand-300 text-slate-700 active:bg-brand-50/20'
                                    }`}
                                >
                                    <span>{itemObj.item}</span>
                                    {isSelected && (
                                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black text-white animate-bounce-in">
                                            ✓
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Action button */}
                    <div className="mt-2">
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
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-in ${
                        isFullyCorrect ? 'bg-gradient-sage text-white shadow-glow-sage' : 'bg-gradient-warm text-white shadow-glow-warm'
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
