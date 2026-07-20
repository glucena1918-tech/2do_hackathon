import React, { useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles, Target } from 'lucide-react';

interface AttentionSymbolsProps {
    payload: {
        target: string;
        grid: string[][];
        target_count: number;
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function AttentionSymbols({ payload, onComplete }: AttentionSymbolsProps) {
    const { target, grid, target_count } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [selectedCells, setSelectedCells] = useState<string[]>([]);
    const [feedback, setFeedback] = useState('');

    const handleCellClick = (rowIdx: number, colIdx: number) => {
        const key = `${rowIdx}-${colIdx}`;
        if (selectedCells.includes(key)) {
            setSelectedCells(selectedCells.filter(k => k !== key));
        } else {
            setSelectedCells([...selectedCells, key]);
        }
    };

    const checkAnswer = () => {
        let correctCount = 0;
        let mistakes = 0;

        grid.forEach((row, rowIdx) => {
            row.forEach((cell, colIdx) => {
                const key = `${rowIdx}-${colIdx}`;
                const isSelected = selectedCells.includes(key);
                const isTarget = cell === target;

                if (isSelected) {
                    if (isTarget) {
                        correctCount++;
                    } else {
                        mistakes++;
                    }
                }
            });
        });

        const percentage = (correctCount / target_count) * 100;
        const score = Math.max(0, Math.round(percentage - (mistakes * 15)));

        setPhase('result');
        if (score === 100) {
            setFeedback('¡Excelente atención! Encontraste todos los símbolos correctamente.');
        } else if (score > 60) {
            setFeedback('¡Muy buen trabajo! Tienes una gran vista.');
        } else {
            setFeedback('¡Gracias por completar el ejercicio! Tu concentración mejora cada día.');
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    const gridColsClass = () => {
        const cols = grid[0].length;
        if (cols === 3) return 'grid-cols-3';
        if (cols === 4) return 'grid-cols-4';
        if (cols === 5) return 'grid-cols-5';
        return 'grid-cols-3';
    };

    return (
        <div className="flex flex-col gap-5 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-4 w-full text-center animate-fade-in">
                    <div className="flex justify-between items-center px-1">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <Target size={14} className="text-warm-500" />
                            Busca: <span className="text-2xl ml-1 bg-warm-50 border border-warm-200 px-3 py-0.5 rounded-full inline-block align-middle font-bold text-warm-700 shadow-xs">{target}</span>
                        </span>
                        <span className="text-xs font-bold text-warm-700 bg-warm-50 px-3 py-1 rounded-full border border-warm-100">
                            Encontrados: {selectedCells.length}
                        </span>
                    </div>

                    {/* Grid */}
                    <div className={`grid ${gridColsClass()} gap-2.5 max-w-[320px] mx-auto w-full mt-1 glass-card p-4 rounded-3xl border border-white/60 shadow-inner`}>
                        {grid.map((row, rowIdx) =>
                            row.map((cell, colIdx) => {
                                const key = `${rowIdx}-${colIdx}`;
                                const isSelected = selectedCells.includes(key);
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => handleCellClick(rowIdx, colIdx)}
                                        className={`aspect-square text-3xl rounded-2xl shadow-xs border-2 transition-all duration-200 active:scale-90 flex items-center justify-center ${
                                            isSelected
                                                ? 'bg-gradient-warm border-warm-500 text-white shadow-glow-warm scale-105'
                                                : 'bg-white border-slate-200 hover:border-warm-300 text-slate-700'
                                        }`}
                                    >
                                        {cell}
                                    </button>
                                );
                            })
                        )}
                    </div>

                    {/* Action button */}
                    <div className="mt-3">
                        <LargeButton 
                            variant="warm" 
                            onClick={checkAnswer}
                            disabled={selectedCells.length === 0}
                        >
                            Comprobar
                        </LargeButton>
                    </div>
                </div>
            )}

            {phase === 'result' && (
                <div className="flex flex-col items-center gap-4 py-8 text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-warm text-white flex items-center justify-center shadow-glow-warm animate-bounce-in">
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
