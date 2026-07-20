import React from 'react';
import { Head } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import AchievementBadge from '../../Components/AchievementBadge';
import { Award, Trophy, Sparkles } from 'lucide-react';

interface Achievement {
    id: number;
    name: string;
    description: string;
    icon: string;
    category: string;
    unlocked_at?: string | null;
}

export default function Index({ achievements }: { achievements: Achievement[] }) {
    const unlockedCount = achievements.filter(a => a.unlocked_at).length;
    const speakOnLoad = `Has conseguido ${unlockedCount} de las ${achievements.length} medallas disponibles en total. ¡Sigue entrenando para desbloquear más logros!`;

    return (
        <ElderLayout speakOnLoad={speakOnLoad}>
            <Head title="Tus Medallas" />

            <div className="flex flex-col gap-5 w-full py-2">
                <div className="text-center animate-fade-in-up">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                        Tus <span className="text-gradient-warm">Medallas</span>
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm leading-relaxed">
                        Desbloquea logros divertidos al ejercitar tu cerebro cada día.
                    </p>
                </div>

                {/* Counter Card */}
                <div className="relative overflow-hidden bg-gradient-amber rounded-3xl p-5 text-white flex items-center justify-between shadow-soft-xl animate-fade-in-up-delay">
                    <div className="flex flex-col gap-0.5 relative z-10">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-100">
                            Medallas ganadas
                        </span>
                        <span className="text-3xl font-black tracking-tight mt-0.5">
                            {unlockedCount} <span className="text-xl font-bold opacity-80">de {achievements.length}</span>
                        </span>
                        <span className="text-xs text-amber-100 font-medium mt-0.5">
                            {Math.round((unlockedCount / (achievements.length || 1)) * 100)}% completado
                        </span>
                    </div>
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-inner relative z-10 animate-bounce-in">
                        <Trophy size={28} className="text-white" />
                    </div>
                    {/* Decorative blobs */}
                    <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
                </div>

                {/* Achievements List */}
                <div className="flex flex-col gap-3 mt-1 animate-fade-in-up-delay-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
                        Todos tus logros
                    </span>
                    {achievements.map((achievement) => (
                        <AchievementBadge
                            key={achievement.id}
                            name={achievement.name}
                            description={achievement.description}
                            icon={achievement.icon}
                            unlockedAt={achievement.unlocked_at}
                        />
                    ))}
                </div>

                {/* Motivation footer */}
                <div className="text-center mt-3 animate-fade-in-up-delay-3">
                    <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                        <Sparkles size={20} className="text-warm-500 shrink-0" />
                        <p className="text-xs text-slate-500 font-medium leading-relaxed text-left">
                            Completa tus entrenamientos diarios sin faltar para ganar nuevas medallas y rachas de constancia.
                        </p>
                    </div>
                </div>
            </div>
        </ElderLayout>
    );
}
