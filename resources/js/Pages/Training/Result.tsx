import React from 'react';
import { Head, Link } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import LargeButton from '../../Components/LargeButton';
import AchievementBadge from '../../Components/AchievementBadge';
import { Star, Award, CheckCircle, Trophy, Sparkles, Clock } from 'lucide-react';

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
                {/* Header with celebration badge */}
                <div className="text-center animate-fade-in-up">
                    <div className="w-18 h-18 w-[72px] h-[72px] rounded-3xl bg-gradient-sage mx-auto flex items-center justify-center shadow-glow-sage mb-3 animate-bounce-in">
                        <Trophy size={36} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
                        ¡Entrenamiento Listo!
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Completaste tu rutina de hoy. ¡Sigue así!
                    </p>
                </div>

                {/* Score Panel */}
                <div className="relative overflow-hidden bg-gradient-hero rounded-3xl p-6 text-white text-center shadow-soft-xl my-5 animate-fade-in-up-delay">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 block">
                        Puntuación de hoy
                    </span>
                    <span className="text-5xl font-black block mt-1 tracking-tight drop-shadow-sm">
                        {Math.round(session.score)} <span className="text-2xl font-bold opacity-80">pts</span>
                    </span>
                    <span className="text-2xl block mt-2 animate-bounce">
                        {getScoreStars(session.score)}
                    </span>
                    <span className="text-xs font-bold inline-flex items-center gap-1.5 mt-3 bg-white/20 backdrop-blur-sm py-1.5 px-4 rounded-full">
                        <Clock size={13} />
                        Duración: {formatDuration(session.duration_seconds)}
                    </span>

                    {/* Decorative blobs inside card */}
                    <div className="absolute -top-10 -left-10 w-28 h-28 rounded-full bg-white/10" />
                    <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-white/10" />
                </div>

                {/* Exercises Detail List */}
                <div className="flex flex-col gap-2.5 my-2 animate-fade-in-up-delay-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
                        Resumen de juegos
                    </span>
                    
                    {session.session_exercises.map((se) => (
                        <div key={se.id} className="glass-card p-4 rounded-2xl border border-white/60 flex justify-between items-center gap-3">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] font-bold text-brand-600 uppercase tracking-wider">
                                    {se.variant.exercise.category.name}
                                </span>
                                <span className="text-base font-bold text-slate-800">
                                    {se.variant.exercise.title}
                                </span>
                            </div>
                            <span className={`font-black text-lg ${se.score >= 80 ? 'text-sage-600' : 'text-brand-600'}`}>
                                {Math.round(se.score)} pts
                            </span>
                        </div>
                    ))}
                </div>

                {/* Unlocked Achievements */}
                {achievements.length > 0 && (
                    <div className="flex flex-col gap-3 my-3 animate-fade-in-up-delay-3">
                        <div className="flex items-center gap-2 pl-1">
                            <Sparkles className="text-warm-500" size={18} />
                            <span className="text-[10px] font-bold text-warm-600 uppercase tracking-widest">
                                ¡Nuevas Medallas Conseguidas!
                            </span>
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

                {/* Bottom CTA */}
                <div className="mt-6 animate-fade-in-up-delay-3">
                    <Link href={route('home')}>
                        <LargeButton variant="sage">
                            Volver al Inicio
                        </LargeButton>
                    </Link>
                </div>
            </div>
        </ElderLayout>
    );
}
