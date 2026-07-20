import React from 'react';
import { Head } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import ProgressCard from '../../Components/ProgressCard';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, CartesianGrid, Tooltip } from 'recharts';
import { Calendar, Brain, Award, Zap, TrendingUp, Sparkles } from 'lucide-react';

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

            <div className="flex flex-col gap-5 w-full py-2">
                <div className="text-center animate-fade-in-up">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                        Tu <span className="text-gradient-brand">Progreso</span>
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm leading-relaxed">
                        Observa cómo ejercitas tu mente cada semana.
                    </p>
                </div>

                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 gap-3.5 animate-fade-in-up-delay">
                    <ProgressCard
                        title="Racha Activa"
                        value={`${streakInfo.streak} días`}
                        description="Días seguidos entrenando tu cerebro."
                        icon={<Zap size={22} className="fill-amber-300 text-amber-200" />}
                        color="amber"
                    />

                    <ProgressCard
                        title="Total Completado"
                        value={`${streakInfo.total} entrenamientos`}
                        description="Ejercicios cognitivos realizados con éxito."
                        icon={<Calendar size={22} />}
                        color="brand"
                    />
                </div>

                {/* Chart 1: Weekly Scores */}
                <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-sm flex flex-col gap-3 animate-fade-in-up-delay-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-brand-500" />
                        Puntuación Semanal (Últimas semanas)
                    </span>
                    
                    <div className="w-full h-52 mt-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weeklyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: '12px' }} 
                                    labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="score" 
                                    stroke="#0d6bdf" 
                                    strokeWidth={3.5} 
                                    dot={{ r: 5, stroke: '#0d6bdf', strokeWidth: 2, fill: '#fff' }} 
                                    activeDot={{ r: 7 }}
                                    name="Puntos"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Chart 2: Category Strengths */}
                <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-sm flex flex-col gap-3 animate-fade-in-up-delay-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                        <Brain size={14} className="text-indigo-500" />
                        Promedio por Categoría Cognitiva
                    </span>
                    
                    <div className="w-full h-52 mt-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryAverages} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: '12px' }}
                                />
                                <Bar 
                                    dataKey="valor" 
                                    fill="#47a54c" 
                                    radius={[8, 8, 0, 0]}
                                    name="Promedio %"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Motivation Box */}
                <div className="relative overflow-hidden bg-gradient-to-r from-sage-50 via-emerald-50 to-sage-50 border border-sage-100 rounded-3xl p-5 text-center animate-fade-in-up-delay-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-sage text-white flex items-center justify-center mx-auto shadow-sm mb-2">
                        <Sparkles size={20} />
                    </div>
                    <p className="text-sage-900 text-base font-bold leading-normal">
                        "El secreto para salir adelante es comenzar."
                    </p>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed font-medium">
                        Sigue practicando diariamente para fortalecer tus conexiones neuronales. ¡Vas muy bien!
                    </p>
                </div>
            </div>
        </ElderLayout>
    );
}
