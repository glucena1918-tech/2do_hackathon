import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Award, Brain, Calendar, CheckCircle } from 'lucide-react';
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
        if (lvl === 1) return 'Suave (Nivel 1)';
        if (lvl === 2) return 'Moderado (Nivel 2)';
        return 'Desafiante (Nivel 3)';
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Resultados" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Header */}
                <div className="text-center mt-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-sm text-3xl mb-4">
                        🏆
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
                        ¡Excelente Trabajo!
                    </h1>
                    <p className="text-slate-500 mt-2 font-medium">
                        Completaste con éxito tu evaluación inicial.
                    </p>
                </div>

                {/* Score Profile Cards */}
                <div className="flex flex-col gap-4 my-6">
                    <h2 className="text-base font-black text-slate-400 uppercase tracking-wider pl-1">
                        Tu perfil cognitivo inicial:
                    </h2>

                    {/* Memory */}
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-2">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>🧠 Memoria</span>
                            <span className="text-sky-600 font-extrabold">{Math.round(assessment.memory_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-sky-500 h-full rounded-full" style={{ width: `${assessment.memory_score}%` }}></div>
                        </div>
                    </div>

                    {/* Attention */}
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-2">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>👁️ Atención</span>
                            <span className="text-emerald-600 font-extrabold">{Math.round(assessment.attention_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${assessment.attention_score}%` }}></div>
                        </div>
                    </div>

                    {/* Language */}
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-2">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>💬 Lenguaje</span>
                            <span className="text-indigo-600 font-extrabold">{Math.round(assessment.language_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${assessment.language_score}%` }}></div>
                        </div>
                    </div>

                    {/* Speed */}
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-2">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>⚡ Velocidad</span>
                            <span className="text-amber-600 font-extrabold">{Math.round(assessment.processing_speed_score)}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full rounded-full" style={{ width: `${assessment.processing_speed_score}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* Level Recommendation */}
                <div className="bg-emerald-50/60 border border-emerald-100/60 p-5 rounded-3xl text-center mb-6">
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider block">
                        Nivel de inicio recomendado:
                    </span>
                    <span className="text-2xl font-black text-emerald-700 block mt-1.5">
                        {getLevelText(assessment.difficulty_recommended)}
                    </span>
                    <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                        Este nivel se adaptará automáticamente cada día según tu rendimiento y comodidad.
                    </p>
                </div>

                {/* Submit button */}
                <div className="flex flex-col gap-2">
                    <Link href={route('home')}>
                        <LargeButton variant="success">
                            Ir al Panel de Inicio
                        </LargeButton>
                    </Link>
                </div>
            </div>
        </div>
    );
}
