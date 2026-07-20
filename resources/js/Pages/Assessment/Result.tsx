import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Award, Brain, Trophy, Sparkles } from 'lucide-react';
import LargeButton from '../../Components/LargeButton';

interface Assessment {
    id: number;
    memory_score: number;
    attention_score: number;
    language_score: number;
    processing_speed_score: number;
    overall_score: number;
    difficulty_recommended: number;
}

export default function Result({ assessment }: { assessment: Assessment }) {
    const getLevelText = (lvl: number) => {
        if (lvl === 1) return 'Nivel Suave (Nivel 1)';
        if (lvl === 2) return 'Nivel Moderado (Nivel 2)';
        return 'Nivel Desafiante (Nivel 3)';
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Resultados de Evaluación" />

            <div className="blob-1 -top-32 -left-32 opacity-45 animate-pulse-slow" />
            <div className="blob-2 -bottom-32 -right-32 opacity-40 animate-pulse-slow" />

            <div className="flex-1 app-shell flex flex-col relative z-10 justify-between px-5 py-8 min-h-screen">
                
                {/* Header */}
                <div className="text-center mt-2 animate-fade-in-up">
                    <div className="w-18 h-18 w-[72px] h-[72px] rounded-3xl bg-gradient-sage mx-auto flex items-center justify-center shadow-glow-sage mb-3 animate-bounce-in">
                        <Trophy size={36} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
                        ¡Excelente Trabajo!
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Completaste con éxito tu evaluación inicial.
                    </p>
                </div>

                {/* Score Profile Cards */}
                <div className="flex flex-col gap-3 my-5 animate-fade-in-up-delay">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
                        Tu perfil cognitivo inicial:
                    </span>

                    {/* Memory */}
                    <div className="glass-card border border-white/60 p-4 rounded-2xl flex flex-col gap-2 shadow-xs">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                            <span>🧠 Memoria</span>
                            <span className="text-brand-600 font-extrabold">{Math.round(assessment.memory_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
                            <div className="bg-gradient-brand h-full rounded-full" style={{ width: `${assessment.memory_score}%` }}></div>
                        </div>
                    </div>

                    {/* Attention */}
                    <div className="glass-card border border-white/60 p-4 rounded-2xl flex flex-col gap-2 shadow-xs">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                            <span>👁️ Atención</span>
                            <span className="text-warm-650 font-extrabold text-warm-600">{Math.round(assessment.attention_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
                            <div className="bg-gradient-warm h-full rounded-full" style={{ width: `${assessment.attention_score}%` }}></div>
                        </div>
                    </div>

                    {/* Language */}
                    <div className="glass-card border border-white/60 p-4 rounded-2xl flex flex-col gap-2 shadow-xs">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                            <span>💬 Lenguaje</span>
                            <span className="text-indigo-600 font-extrabold">{Math.round(assessment.language_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
                            <div className="bg-gradient-indigo h-full rounded-full" style={{ width: `${assessment.language_score}%` }}></div>
                        </div>
                    </div>

                    {/* Speed */}
                    <div className="glass-card border border-white/60 p-4 rounded-2xl flex flex-col gap-2 shadow-xs">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                            <span>⚡ Velocidad</span>
                            <span className="text-brand-600 font-extrabold">{Math.round(assessment.processing_speed_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
                            <div className="bg-gradient-brand h-full rounded-full" style={{ width: `${assessment.processing_speed_score}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* Level Recommendation */}
                <div className="relative overflow-hidden rounded-3xl p-5 text-center mb-5 animate-fade-in-up-delay-2"
                     style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #d1fae5 100%)' }}>
                    <div className="flex flex-col items-center gap-1.5 relative z-10">
                        <span className="text-[10px] font-bold text-sage-600 uppercase tracking-widest flex items-center gap-1">
                            <Sparkles size={12} />
                            Nivel de inicio recomendado
                        </span>
                        <span className="text-2xl font-black text-sage-800 tracking-tight">
                            {getLevelText(assessment.difficulty_recommended)}
                        </span>
                        <p className="text-slate-600 text-xs mt-1.5 leading-relaxed font-medium max-w-[260px]">
                            Este nivel se adaptará automáticamente cada día según tu rendimiento y comodidad.
                        </p>
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-sage-200/30" />
                </div>

                {/* Submit button */}
                <div className="flex flex-col gap-2 mt-2 animate-fade-in-up-delay-3">
                    <Link href={route('home')} className="w-full">
                        <LargeButton variant="sage">
                            Ir al Inicio
                        </LargeButton>
                    </Link>
                </div>
            </div>
        </div>
    );
}
