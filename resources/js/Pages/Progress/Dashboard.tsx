import React from 'react';
import { Head } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import ProgressCard from '../../Components/ProgressCard';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, CartesianGrid, Tooltip } from 'recharts';
import { Calendar, Brain, Award, Zap } from 'lucide-react';

interface WeeklyTrendData {
    label: string;
    score: number;
    sessions: number;
}

interface CategoryAvgData {
    category: string;
    valor: number;
}

interface StreakInfo {
    streak: number;
    total: number;
}

export default function Dashboard({ 
    weeklyTrend, 
    categoryAverages, 
    streakInfo 
}: { 
    weeklyTrend: WeeklyTrendData[]; 
    categoryAverages: CategoryAvgData[]; 
    streakInfo: StreakInfo; 
}) {
    const speakOnLoad = `Aquí puedes ver tu progreso. Tienes una racha activa de ${streakInfo.streak} días y completaste un total de ${streakInfo.total} sesiones. ¡Sigue con este gran avance!`;

    return (
        <ElderLayout speakOnLoad={speakOnLoad}>
            <Head title="Tu Progreso" />

            <div className="flex flex-col gap-6 w-full">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                        Tu Progreso
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Observa cómo ejercitas tu mente cada semana.
                    </p>
                </div>

                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 gap-3.5 mt-2">
                    <ProgressCard
                        title="Racha Activa"
                        value={`${streakInfo.streak} días`}
                        description="Días seguidos entrenando tu cerebro."
                        icon={<Zap size={22} className="fill-amber-300 text-amber-300" />}
                        color="amber"
                    />

                    <ProgressCard
                        title="Total Completado"
                        value={`${streakInfo.total} entrenamientos`}
                        description="Ejercicios cognitivos realizados con éxito."
                        icon={<Calendar size={22} />}
                        color="sky"
                    />
                </div>

                {/* Chart 1: Weekly Scores */}
                <div className="border border-slate-100 rounded-3xl p-5 bg-slate-50 shadow-inner flex flex-col gap-3">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">
                        Puntuación Semanal (Últimas semanas)
                    </h2>
                    
                    <div className="w-full h-56 mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weeklyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }} 
                                    labelStyle={{ fontWeight: 'bold', color: '#1e293b' }}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="score" 
                                    stroke="#0284c7" 
                                    strokeWidth={4} 
                                    dot={{ r: 6, stroke: '#0284c7', strokeWidth: 2, fill: '#fff' }} 
                                    activeDot={{ r: 8 }}
                                    name="Puntos"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Chart 2: Category Strengths */}
                <div className="border border-slate-100 rounded-3xl p-5 bg-slate-50 shadow-inner flex flex-col gap-3">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">
                        Promedio por Categoría Cognitiva
                    </h2>
                    
                    <div className="w-full h-56 mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryAverages} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="category" stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                                />
                                <Bar 
                                    dataKey="valor" 
                                    fill="#4f46e5" 
                                    radius={[10, 10, 0, 0]}
                                    name="Promedio %"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Motivation Box */}
                <div className="bg-emerald-50/60 border border-emerald-100/60 rounded-3xl p-5 text-center mt-2 flex flex-col items-center">
                    <span className="text-2xl mb-1.5">🌟</span>
                    <p className="text-emerald-800 text-base font-bold leading-normal">
                        "El secreto para salir adelante es comenzar."
                    </p>
                    <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-medium">
                        Sigue practicando diariamente para fortalecer tus conexiones neuronales. ¡Vas muy bien!
                    </p>
                </div>
            </div>
        </ElderLayout>
    );
}
