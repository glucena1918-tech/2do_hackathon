import React from 'react';
import { Head, Link } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import LargeButton from '../../Components/LargeButton';
import MotivationMessage from '../../Components/MotivationMessage';
import { usePage } from '@inertiajs/react';
import { Brain, Flame, CheckCircle, ArrowRight, Lightbulb, Trophy } from 'lucide-react';

interface User {
    id: number;
    first_name: string;
    nickname?: string;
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

            <div className="flex flex-col gap-5 w-full py-2">
                
                {/* Greeting */}
                <div className="text-center animate-fade-in-up">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                        ¡Hola, <span className="text-gradient-brand">{displayName}</span>!
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Qué alegría tenerte aquí de nuevo.
                    </p>
                </div>

                {/* Streak Counter */}
                <div className="relative overflow-hidden rounded-3xl p-5 animate-fade-in-up-delay"
                     style={{ background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #fef3c7 100%)' }}>
                    <div className="flex items-center justify-between relative z-10">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-bold text-warm-600 uppercase tracking-widest">
                                Racha de Constancia
                            </span>
                            <span className="text-3xl font-black text-warm-800 tracking-tight">
                                {streak} {streak === 1 ? 'Día' : 'Días'}
                            </span>
                            <span className="text-xs text-warm-600 font-medium">Seguidos sin faltar</span>
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-gradient-warm text-white flex items-center justify-center shadow-glow-warm animate-pulse-gentle">
                            <Flame size={30} strokeWidth={2.5} />
                        </div>
                    </div>
                    {/* Decorative circle */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-warm-200/30" />
                </div>

                {/* Training CTA */}
                <div className="animate-fade-in-up-delay-2">
                    {alreadyTrainedToday ? (
                        <div className="relative overflow-hidden rounded-3xl p-6 text-center flex flex-col items-center gap-3"
                             style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #d1fae5 100%)' }}>
                            <div className="w-14 h-14 rounded-2xl bg-gradient-sage text-white flex items-center justify-center shadow-glow-sage animate-bounce-in">
                                <CheckCircle size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-sage-800 tracking-tight">
                                    ¡Tarea Cumplida!
                                </h3>
                                <p className="text-slate-600 text-sm mt-1.5 font-medium leading-relaxed max-w-[260px] mx-auto">
                                    Ya realizaste tus ejercicios de hoy. ¡Tu cerebro te lo agradece! Descansa y vuelve mañana.
                                </p>
                            </div>
                            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-sage-200/30" />
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
                                Tu entrenamiento de hoy
                            </span>
                            
                            <Link href={route('training.session')} className="w-full group">
                                <div className="w-full py-5 px-6 bg-gradient-brand text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-brand-200/60 hover:shadow-glow-brand transition-all duration-300 active:scale-[0.97]">
                                    <Brain size={26} strokeWidth={2.5} />
                                    Empezar a Jugar
                                    <ArrowRight size={20} className="ml-auto opacity-60 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Motivation Box */}
                <div className="animate-fade-in-up-delay-3">
                    <MotivationMessage 
                        message={motivationMessage} 
                        type="love" 
                    />
                </div>

                {/* Helpful tip */}
                <div className="glass-card rounded-2xl p-4 flex items-start gap-3 animate-fade-in-up-delay-3">
                    <div className="w-8 h-8 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                        <Lightbulb size={16} className="text-brand-500" />
                    </div>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        <strong className="text-slate-600">Consejo:</strong> Haz tus ejercicios a la misma hora cada día para crear un hábito saludable y ganar más medallas.
                    </p>
                </div>
            </div>
        </ElderLayout>
    );
}
