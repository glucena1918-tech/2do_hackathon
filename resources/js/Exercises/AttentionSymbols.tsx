import React, { useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles } from 'lucide-react';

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
    const [selectedCells, setSelectedCells] = useState<string[]>([]); // stores "row-col" keys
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

        // Score based on correct targets found minus mistakes, capped at 0-100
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

    // Calculate columns for grid CSS
    const gridColsClass = () => {
        const cols = grid[0].length;
        if (cols === 3) return 'grid-cols-3';
        if (cols === 4) return 'grid-cols-4';
        if (cols === 5) return 'grid-cols-5';
        return 'grid-cols-3';
    };

    return (
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-5 w-full text-center">
                    <div className="flex justify-between items-center px-1">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                            Busca el símbolo: <span className="text-2xl ml-1 bg-sky-50 border border-sky-100 px-2.5 py-0.5 rounded-full inline-block align-middle">{target}</span>
                        </span>
                        <span className="text-xs font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
                            Encontrados: {selectedCells.length}
                        </span>
                    </div>

                    {/* Grid */}
                    <div className={`grid ${gridColsClass()} gap-3 max-w-[320px] mx-auto w-full mt-2 bg-slate-50 border border-slate-100 p-4 rounded-3xl shadow-inner`}>
                        {grid.map((row, rowIdx) =>
                            row.map((cell, colIdx) => {
                                const key = `${rowIdx}-${colIdx}`;
                                const isSelected = selectedCells.includes(key);
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => handleCellClick(rowIdx, colIdx)}
                                        className={`aspect-square text-4xl rounded-2xl shadow-sm border-2 transition-all active:scale-90 flex items-center justify-center ${
                                            isSelected
                                                ? 'bg-sky-500 border-sky-600 text-white shadow-md shadow-sky-100'
                                                : 'bg-white border-slate-200 hover:border-sky-300 text-slate-700 active:bg-sky-50'
                                        }`}
                                    >
                                        {cell}
                                    </button>
                                );
                            })
                        )}
                    </div>

                    {/* Action button */}
                    <div className="mt-4">
                        <LargeButton 
                            variant="primary" 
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
