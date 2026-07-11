import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import ExerciseContainer from '../../Components/ExerciseContainer';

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
        setHelpText(null); // Reset help

        if (currentIdx + 1 < exercises.length) {
            setCurrentIdx(currentIdx + 1);
        } else {
            // Finished all 6! Post to submit results
            router.post(route('assessment.submit'), {
                results: newResults
            });
        }
    };

    const handleHelpClick = () => {
        setHelpText(`Lee las instrucciones con atención. No te preocupes por equivocarte, puedes tomarte todo el tiempo que necesites.`);
    };

    // Render the active exercise component dynamically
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
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-500 font-bold">
                Cargando juegos...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Juego" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-6 justify-between min-h-screen">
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

                {/* Help drawer/text */}
                {helpText && (
                    <div className="mt-4 p-4 bg-sky-50 border border-sky-100 rounded-2xl text-sky-700 text-sm font-semibold transition-all">
                        💡 {helpText}
                    </div>
                )}
            </div>
        </div>
    );
}
