import React, { useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import LargeButton from '../../Components/LargeButton';
import AchievementBadge from '../../Components/AchievementBadge';
import { Star, Award } from 'lucide-react';

interface Exercise {
    id: number;
    title: string;
    category: {
        name: string;
        slug: string;
    };
}

interface Variant {
    id: number;
    exercise: Exercise;
}

interface SessionExercise {
    id: number;
    score: number;
    mistakes: number;
    response_time: number;
    variant: Variant;
}

interface SessionData {
    id: number;
    score: number;
    duration_seconds: number;
    session_exercises: SessionExercise[];
}

interface Achievement {
    id: number;
    name: string;
    description: string;
    icon: string;
    pivot: {
        unlocked_at: string;
    };
}

export default function Result({ session, achievements }: { session: SessionData; achievements: Achievement[] }) {
    const formatDuration = (totalSecs: number) => {
        const mins = Math.floor(totalSecs / 60);
        const secs = totalSecs % 60;
        return `${mins} min ${secs} seg`;
    };

    const getScoreStars = (score: number) => {
        if (score >= 90) return '⭐ ⭐ ⭐';
        if (score >= 70) return '⭐ ⭐';
        return '⭐';
    };

    const speakMessage = `¡Enhorabuena! Has completado el entrenamiento de hoy con una puntuación media de ${Math.round(session.score)} puntos. ¡Buen trabajo!`;

    return (
        <ElderLayout speakOnLoad={speakMessage}>
            <Head title="Resultados del Día" />

            <div className="w-full flex-1 flex flex-col justify-between py-2">
                <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-sm text-3xl mb-3">
                        🎉
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
                        ¡Entrenamiento Listo!
                    </h1>
                    <p className="text-slate-500 mt-1.5 font-medium text-sm">
                        Completaste tu rutina de hoy. ¡Sigue así!
                    </p>
                </div>

                {/* Score panel */}
                <div className="bg-gradient-to-tr from-sky-400 to-sky-500 rounded-3xl p-6 text-white text-center shadow-lg shadow-sky-100 my-5">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-85 block">
                        Puntuación de hoy:
                    </span>
                    <span className="text-5xl font-black block mt-1 tracking-tight">
                        {Math.round(session.score)} puntos
                    </span>
                    <span className="text-xl block mt-2 animate-bounce">
                        {getScoreStars(session.score)}
                    </span>
                    <span className="text-xs font-bold block mt-3 bg-white/20 py-1.5 px-3 rounded-full inline-block">
                        Duración: {formatDuration(session.duration_seconds)}
                    </span>
                </div>

                {/* Exercises Detail List */}
                <div className="flex flex-col gap-3 my-2">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
                        Resumen de juegos:
                    </h2>
                    
                    {session.session_exercises.map((se) => (
                        <div key={se.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex justify-between items-center gap-3">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-xs font-bold text-slate-400">
                                    {se.variant.exercise.category.name}
                                </span>
                                <span className="text-base font-black text-slate-700">
                                    {se.variant.exercise.title}
                                </span>
                            </div>
                            <span className={`font-black text-lg ${se.score >= 80 ? 'text-emerald-500' : 'text-sky-500'}`}>
                                {Math.round(se.score)} pts
                            </span>
                        </div>
                    ))}
                </div>

                {/* Unlocked Achievements */}
                {achievements.length > 0 && (
                    <div className="flex flex-col gap-3 my-4">
                        <div className="flex items-center gap-2 pl-1">
                            <Award className="text-amber-500" size={18} />
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                ¡Nuevas Medallas Conseguidas!
                            </h2>
                        </div>
                        {achievements.map((achievement) => (
                            <AchievementBadge
                                key={achievement.id}
                                name={achievement.name}
                                description={achievement.description}
                                icon={achievement.icon}
                                unlockedAt={achievement.pivot.unlocked_at}
                            />
                        ))}
                    </div>
                )}

                {/* Bottom Back Button */}
                <div className="mt-6">
                    <Link href={route('home')}>
                        <LargeButton variant="success">
                            Volver al Inicio
                        </LargeButton>
                    </Link>
                </div>
            </div>
        </ElderLayout>
    );
}
