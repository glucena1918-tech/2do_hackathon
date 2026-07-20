import React, { useState } from 'react';
import LargeButton from '../Components/LargeButton';
import { Sparkles, BookOpen, CheckCircle } from 'lucide-react';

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
    const [isCorrect, setIsCorrect] = useState(false);

    const handleSelectOption = (option: string) => {
        setSelectedOption(option);
    };

    const checkAnswer = () => {
        if (!selectedOption) return;

        const correct_answer = selectedOption === correct;
        const score = correct_answer ? 100 : 0;
        const mistakes = correct_answer ? 0 : 1;

        setIsCorrect(correct_answer);
        setPhase('result');
        if (correct_answer) {
            setFeedback('¡Correcto! Completaste la frase de forma perfecta.');
        } else {
            setFeedback(`La respuesta correcta era: "${correct}". ¡Sigue adelante, vas muy bien!`);
        }

        // Voice feedback
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const speechText = correct_answer ? '¡Correcto!' : 'Buen intento';
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }

        setTimeout(() => {
            onComplete({ score, mistakes });
        }, 3500);
    };

    // Render sentence with highlight or blank
    const renderSentence = () => {
        const parts = sentence.split('_____');
        return (
            <p className="text-xl font-bold text-slate-800 leading-relaxed text-center px-2 py-3">
                {parts[0]}
                <span className={`inline-block px-4 py-1.5 mx-1 border-b-[3px] rounded-xl transition-all duration-300 ${
                    selectedOption 
                        ? 'border-brand-500 bg-brand-50 text-brand-700 font-extrabold text-2xl shadow-sm' 
                        : 'border-slate-300 bg-slate-50 text-transparent select-none min-w-[100px]'
                }`}>
                    {selectedOption || '________'}
                </span>
                {parts[1]}
            </p>
        );
    };

    return (
        <div className="flex flex-col gap-5 items-center w-full">
            {phase === 'play' && (
                <div className="flex flex-col gap-5 w-full text-center animate-fade-in">
                    {/* Header label */}
                    <span className="text-xs font-bold text-sage-600 uppercase tracking-widest bg-sage-50 px-3 py-1 rounded-full self-start flex items-center gap-1.5">
                        <BookOpen size={13} />
                        Completa la frase
                    </span>

                    {/* Sentence box */}
                    <div className="glass-card border border-sage-100/80 rounded-3xl p-5 shadow-xs flex items-center justify-center min-h-[100px]">
                        {renderSentence()}
                    </div>

                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left pl-1">
                        Elige la palabra que falta:
                    </span>

                    {/* Options Grid */}
                    <div className="flex flex-col gap-2.5">
                        {options.map((option, idx) => {
                            const isSelected = selectedOption === option;
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleSelectOption(option)}
                                    className={`w-full py-4 px-5 rounded-2xl border-2 text-lg font-bold flex items-center justify-between transition-all duration-200 active:scale-[0.98] ${
                                        isSelected 
                                            ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-md shadow-brand-100/50 font-black' 
                                            : 'border-slate-200 bg-white hover:border-brand-200 hover:bg-brand-50/30 text-slate-700'
                                    }`}
                                >
                                    <span className="flex items-center gap-3">
                                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black border-2 transition-all ${
                                            isSelected ? 'bg-brand-500 border-brand-500 text-white' : 'bg-slate-50 border-slate-200 text-slate-400'
                                        }`}>
                                            {String.fromCharCode(65 + idx)}
                                        </span>
                                        {option}
                                    </span>
                                    {isSelected && <CheckCircle size={20} className="text-brand-500" />}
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
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-in ${
                        isCorrect ? 'bg-gradient-sage text-white shadow-glow-sage' : 'bg-gradient-warm text-white shadow-glow-warm'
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
