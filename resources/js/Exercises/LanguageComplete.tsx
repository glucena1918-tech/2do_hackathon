import React, { useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles } from 'lucide-react';

interface LanguageCompleteProps {
    payload: {
        sentence: string;
        options: string[];
        correct: string;
    };
    onComplete: (data: { score: number; mistakes: number }) => void;
}

export default function LanguageComplete({ payload, onComplete }: LanguageCompleteProps) {
    const { sentence, options, correct } = payload;
    const [phase, setPhase] = useState<'play' | 'result'>('play');
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [feedback, setFeedback] = useState('');

    const handleSelectOption = (option: string) => {
        setSelectedOption(option);
    };

    const checkAnswer = () => {
        if (!selectedOption) return;

        const isCorrect = selectedOption === correct;
        const score = isCorrect ? 100 : 0;
        const mistakes = isCorrect ? 0 : 1;

        setPhase('result');
        if (isCorrect) {
            setFeedback('¡Correcto! Completaste la frase de forma muy lógica.');
        } else {
            setFeedback(`La respuesta correcta era: "${correct}". ¡Sigue adelante, vas muy bien!`);
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    // Render sentence with highlight or blank
    const renderSentence = () => {
        const parts = sentence.split('_____');
        return (
            <p className="text-xl font-bold text-slate-700 leading-relaxed text-center px-2 py-4">
                {parts[0]}
                <span className={`px-4 py-1.5 mx-1.5 border-b-3 rounded-xl transition-all duration-200 ${
                    selectedOption 
                        ? 'border-sky-500 bg-sky-50 text-sky-600 font-extrabold text-2xl' 
                        : 'border-slate-350 bg-slate-50 text-transparent select-none'
                }`}>
                    {selectedOption || '________'}
                </span>
                {parts[1]}
            </p>
        );
    };

    return (
        <div className="flex flex-col gap-6 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-6 w-full text-center">
                    {/* Sentence box */}
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5 shadow-inner flex items-center justify-center min-h-[120px]">
                        {renderSentence()}
                    </div>

                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider text-left pl-1">
                        Elige la palabra que falta:
                    </span>

                    {/* Options Grid */}
                    <div className="flex flex-col gap-3">
                        {options.map((option, idx) => {
                            const isSelected = selectedOption === option;
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleSelectOption(option)}
                                    className={`w-full py-4.5 px-6 rounded-2xl border-2 text-xl font-bold flex items-center justify-between transition-all active:scale-[0.99] ${
                                        isSelected 
                                            ? 'border-sky-500 bg-sky-50 text-sky-600 shadow-md shadow-sky-100/50 font-black' 
                                            : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700 active:bg-sky-50'
                                    }`}
                                >
                                    <span>{option}</span>
                                    {isSelected && <span className="text-sky-500 text-lg font-bold">✓</span>}
                                </button>
                            );
                        })}
                    </div>

                    {/* Action button */}
                    <div className="mt-2">
                        <LargeButton 
                            variant="primary" 
                            onClick={checkAnswer}
                            disabled={!selectedOption}
                        >
                            Comprobar frase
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
