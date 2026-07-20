import React, { useState } from 'react';
import { Head, router, Link } from '@inertiajs/react';
import ExerciseContainer from '../../Components/ExerciseContainer';
import { ArrowLeft } from 'lucide-react';

// Import Exercise Components
import MemorySequence from '../../Exercises/MemorySequence';
import MemoryWords from '../../Exercises/MemoryWords';
import AttentionSymbols from '../../Exercises/AttentionSymbols';
import AttentionSelection from '../../Exercises/AttentionSelection';
import LanguageComplete from '../../Exercises/LanguageComplete';
import LanguageCategories from '../../Exercises/LanguageCategories';
import SpeedComparison from '../../Exercises/SpeedComparison';
import SpeedDecision from '../../Exercises/SpeedDecision';

interface ExerciseData {
    exercise_id: number;
    variant_id: number;
    title: string;
    slug: string;
    category_name: string;
    category_slug: string;
    instructions: string;
    component_name: string;
    payload: any;
}

export default function Exercise({ exercises }: { exercises: ExerciseData[] }) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [results, setResults] = useState<Array<{ category_slug: string; score: number }>>([]);
    const [helpText, setHelpText] = useState<string | null>(null);

    const currentExercise = exercises[currentIdx];

    const handleExerciseComplete = (data: { score: number; mistakes: number }) => {
        const newResults = [
            ...results,
            {
                category_slug: currentExercise.category_slug,
                score: data.score
            }
        ];
        
        setResults(newResults);
        setHelpText(null);

        if (currentIdx + 1 < exercises.length) {
            setCurrentIdx(currentIdx + 1);
        } else {
            router.post(route('assessment.submit'), {
                results: newResults
            });
        }
    };

    const handleHelpClick = () => {
        setHelpText(`Lee las instrucciones con atención. No te preocupes por equivocarte, tómate todo el tiempo que necesites. Puedes usar el botón de 'Pausar tiempo' si lo requieres.`);
    };

    const renderActiveExercise = () => {
        if (!currentExercise) return null;

        const props = {
            payload: currentExercise.payload,
            onComplete: handleExerciseComplete
        };

        switch (currentExercise.component_name) {
            case 'MemorySequence':
                return <MemorySequence {...props} />;
            case 'MemoryWords':
                return <MemoryWords {...props} />;
            case 'AttentionSymbols':
                return <AttentionSymbols {...props} />;
            case 'AttentionSelection':
                return <AttentionSelection {...props} />;
            case 'LanguageComplete':
                return <LanguageComplete {...props} />;
            case 'LanguageCategories':
                return <LanguageCategories {...props} />;
            case 'SpeedComparison':
                return <SpeedComparison {...props} />;
            case 'SpeedDecision':
                return <SpeedDecision {...props} />;
            default:
                return (
                    <div className="text-center p-4 text-slate-500 font-bold">
                        Juego no soportado.
                    </div>
                );
        }
    };

    if (!currentExercise) {
        return (
            <div className="min-h-screen bg-gradient-landing flex items-center justify-center p-6 text-slate-500 font-bold">
                Cargando juegos...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Evaluación Cognitiva" />

            <div className="blob-1 -top-32 -left-32 opacity-30" />

            <div className="flex-1 app-shell flex flex-col px-5 py-5 justify-between min-h-screen relative z-10">
                <ExerciseContainer
                    title={currentExercise.title}
                    categoryName={currentExercise.category_name}
                    instructions={currentExercise.instructions}
                    currentStep={currentIdx + 1}
                    totalSteps={exercises.length}
                    onHelpClick={handleHelpClick}
                >
                    {renderActiveExercise()}
                </ExerciseContainer>

                {/* Help text */}
                {helpText && (
                    <div className="mt-4 p-4 glass-card border border-brand-200 rounded-2xl text-brand-800 text-sm font-semibold transition-all shadow-sm">
                        💡 {helpText}
                    </div>
                )}
            </div>
        </div>
    );
}
