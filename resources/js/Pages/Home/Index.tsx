import React from 'react';
import { Head, Link } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import LargeButton from '../../Components/LargeButton';
import MotivationMessage from '../../Components/MotivationMessage';
import { usePage } from '@inertiajs/react';
import { Brain, Star, CheckCircle, Flame } from 'lucide-react';

interface User {
    id: number;
    first_name: string;
    nickname?: string;
}

interface PageProps {
    auth: {
        user: User;
    };
}

export default function Index({ 
    alreadyTrainedToday, 
    streak, 
    motivationMessage 
}: { 
    alreadyTrainedToday: boolean; 
    streak: number; 
    motivationMessage: string; 
}) {
    const { auth } = usePage().props as any;
    const user = auth.user;
    
    const displayName = user?.nickname || user?.first_name || 'Amigo';

    const welcomeMessage = alreadyTrainedToday 
        ? `¡Hola ${displayName}! Ya completaste tu rutina de hoy. Tu racha es de ${streak} días.`
        : `¡Hola ${displayName}! Tienes tu entrenamiento diario listo. Tu racha actual es de ${streak} días. ¿Comenzamos?`;

    return (
        <ElderLayout speakOnLoad={welcomeMessage}>
            <Head title="Inicio" />

            <div className="flex flex-col gap-6 w-full py-2">
                
                {/* Greeting */}
                <div className="text-center">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                        ¡Hola, {displayName}!
                    </h1>
                    <p className="text-slate-500 mt-1.5 font-medium text-sm">
                        Qué alegría tenerte aquí de nuevo.
                    </p>
                </div>

                {/* Streak Counter Banner */}
                <div className="bg-amber-50 border-2 border-amber-100 rounded-3xl p-5 flex items-center justify-between shadow-sm">
                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                            Racha de Constancia:
                        </span>
                        <span className="text-2xl font-black text-amber-800 tracking-tight">
                            {streak} {streak === 1 ? 'Día' : 'Días'} Seguidos
                        </span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-sm text-2xl shrink-0 animate-pulse">
                        🔥
                    </div>
                </div>

                {/* Training CTA */}
                <div className="flex flex-col gap-4">
                    {alreadyTrainedToday ? (
                        <div className="bg-emerald-50 border-2 border-emerald-100/60 rounded-3xl p-6 text-center shadow-sm flex flex-col items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center text-2xl shadow-md shadow-emerald-100">
                                ✓
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-emerald-800 tracking-tight">
                                    ¡Tarea Cumplida!
                                </h3>
                                <p className="text-slate-600 text-sm mt-1.5 font-medium leading-relaxed max-w-[280px] mx-auto">
                                    Ya realizaste tus ejercicios de hoy. ¡Tu cerebro te lo agradece! Descansa y vuelve mañana.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">
                                Tu entrenamiento de hoy:
                            </span>
                            
                            <Link href={route('training.session')} className="w-full">
                                <LargeButton variant="primary" className="py-6.5 text-2xl shadow-xl shadow-sky-100/50">
                                    <Brain className="fill-white/10" size={26} />
                                    Empezar a Jugar
                                </LargeButton>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Motivation Box */}
                <MotivationMessage 
                    message={motivationMessage} 
                    type="love" 
                />

                {/* Helpful tips card */}
                <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-4 text-center mt-2">
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        💡 <strong>Consejo:</strong> Haz tus ejercicios a la misma hora cada día para crear un hábito saludable y ganar más medallas.
                    </p>
                </div>
            </div>
        </ElderLayout>
    );
}
