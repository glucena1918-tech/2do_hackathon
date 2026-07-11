import React from 'react';
import { Head } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import AchievementBadge from '../../Components/AchievementBadge';
import { Award } from 'lucide-react';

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

            <div className="flex flex-col gap-6 w-full">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                        Tus Medallas
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Desbloquea logros divertidos al ejercitar tu cerebro cada día.
                    </p>
                </div>

                {/* Counter Card */}
                <div className="bg-gradient-to-tr from-amber-400 to-amber-500 rounded-3xl p-5 text-white flex items-center justify-between shadow-lg shadow-amber-100">
                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold uppercase opacity-85 tracking-wider">
                            Medallas ganadas:
                        </span>
                        <span className="text-3xl font-black tracking-tight mt-0.5">
                            {unlockedCount} de {achievements.length}
                        </span>
                    </div>
                    <div className="p-3 bg-white/20 rounded-2xl shadow-inner">
                        <Award size={32} className="fill-amber-300 text-amber-200" />
                    </div>
                </div>

                {/* Achievements List */}
                <div className="flex flex-col gap-3.5 mt-2">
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
                <div className="text-center mt-4">
                    <p className="text-xs text-slate-400 font-medium">
                        Completa tus entrenamientos diarios sin faltar para ganar nuevas medallas y rachas de constancia.
                    </p>
                </div>
            </div>
        </ElderLayout>
    );
}
