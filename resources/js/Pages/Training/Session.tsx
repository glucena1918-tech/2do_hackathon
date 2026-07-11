import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import ExerciseContainer from '../../Components/ExerciseContainer';
import axios from 'axios';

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

interface SessionData {
    id: number;
    user_id: number;
    completed: boolean;
}

export default function Session({ session, exercises }: { session: SessionData; exercises: ExerciseData[] }) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [helpText, setHelpText] = useState<string | null>(null);

    const currentExercise = exercises[currentIdx];

    const handleExerciseComplete = (data: { score: number; mistakes: number }) => {
        // Record response time based on an approximate timer or pass a default duration
        const responseTime = 30; 

        // 1. Post individual exercise result asynchronously to backend
        axios.post(route('training.submit'), {
            session_id: session.id,
            variant_id: currentExercise.variant_id,
            score: data.score,
            mistakes: data.mistakes,
            hints_used: 0,
            response_time: responseTime
        })
        .then(() => {
            setHelpText(null);
            
            // 2. Go to next exercise or submit final session
            if (currentIdx + 1 < exercises.length) {
                setCurrentIdx(currentIdx + 1);
            } else {
                // All 4 completed! Call finish route
                router.post(route('training.finish'), {
                    session_id: session.id
                });
            }
        })
        .catch(err => {
            console.error("Error submitting exercise result:", err);
            // Fallback: Proceed even if network request had issues (partial offline support)
            if (currentIdx + 1 < exercises.length) {
                setCurrentIdx(currentIdx + 1);
            } else {
                router.post(route('training.finish'), {
                    session_id: session.id
                });
            }
        });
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

    if (exercises.length === 0) {
        return (
            <ElderLayout>
                <div className="text-center py-10">
                    <p className="text-lg font-bold text-slate-500">No hay ejercicios activos hoy.</p>
                </div>
            </ElderLayout>
        );
    }

    return (
        <ElderLayout speakOnLoad={currentExercise ? `Comenzamos el juego: ${currentExercise.title}. ${currentExercise.instructions}` : ''}>
            <Head title="Sesión de Entrenamiento" />

            {currentExercise && (
                <div className="w-full flex-1 flex flex-col justify-between">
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
            )}
        </ElderLayout>
    );
}
