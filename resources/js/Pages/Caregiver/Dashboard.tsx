import React from 'react';
import { Head, Link } from '@inertiajs/react';
import CaregiverLayout from '../../Layouts/CaregiverLayout';
import ProgressCard from '../../Components/ProgressCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calendar, Brain, Award, Zap, Clock, TrendingUp, ShieldCheck } from 'lucide-react';

interface CaregiverData {
    id: number;
    name: string;
    relationship: string;
}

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

interface RecentSession {
    id: number;
    score: number;
    duration_seconds: number;
    completed: boolean;
    finished_at?: string | null;
    started_at: string;
}

export default function Dashboard({
    caregiver,
    weeklyTrend,
    categoryAverages,
    streakInfo,
    recentSessions
}: {
    caregiver: CaregiverData;
    weeklyTrend: WeeklyTrendData[];
    categoryAverages: CategoryAvgData[];
    streakInfo: StreakInfo;
    recentSessions: RecentSession[];
}) {
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <CaregiverLayout>
            <Head title="Resumen General" />

            <div className="flex flex-col gap-6 w-full">
                {/* Welcome caregiver banner */}
                <div className="animate-fade-in-up">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                        ¡Hola, <span className="text-indigo-600">{caregiver.name}</span>!
                    </h1>
                    <p className="text-slate-500 text-sm mt-0.5 font-medium leading-relaxed">
                        Supervisa y da seguimiento al entrenamiento cognitivo diario de tu familiar.
                    </p>
                </div>

                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up-delay">
                    <ProgressCard
                        title="Racha de constancia"
                        value={`${streakInfo.streak} días`}
                        description="Días consecutivos que ha practicado."
                        icon={<Zap size={20} className="fill-amber-300 text-amber-200" />}
                        color="amber"
                    />

                    <ProgressCard
                        title="Sesiones totales"
                        value={`${streakInfo.total} completadas`}
                        description="Entrenamientos realizados en total."
                        icon={<Calendar size={20} />}
                        color="brand"
                    />
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1 animate-fade-in-up-delay-2">
                    {/* Trend Line Chart */}
                    <div className="glass-card rounded-3xl p-5 border border-slate-200/60 shadow-sm flex flex-col gap-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                            <TrendingUp size={14} className="text-indigo-500" />
                            Tendencia de Puntos Semanal
                        </span>
                        
                        <div className="w-full h-48 mt-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={weeklyTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                                    <Line 
                                        type="monotone" 
                                        dataKey="score" 
                                        stroke="#4f46e5" 
                                        strokeWidth={3} 
                                        dot={{ r: 4, stroke: '#4f46e5', strokeWidth: 1.5, fill: '#fff' }} 
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Category Strengths Bar Chart */}
                    <div className="glass-card rounded-3xl p-5 border border-slate-200/60 shadow-sm flex flex-col gap-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                            <Brain size={14} className="text-brand-500" />
                            Fortalezas por Área Cognitiva
                        </span>
                        
                        <div className="w-full h-48 mt-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryAverages} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                                    <Bar 
                                        dataKey="valor" 
                                        fill="#2aa1fd" 
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Recent Sessions Table */}
                <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm mt-1 animate-fade-in-up-delay-3">
                    <div className="bg-slate-50/80 border-b border-slate-200/60 px-5 py-4 flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <Clock size={15} className="text-indigo-500" />
                            Últimos entrenamientos del paciente
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase bg-slate-50/40">
                                    <th className="px-5 py-3">Fecha y Hora</th>
                                    <th className="px-5 py-3">Puntuación</th>
                                    <th className="px-5 py-3">Duración</th>
                                    <th className="px-5 py-3">Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentSessions.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-8 text-center text-slate-400 text-sm font-medium">
                                            No se registran sesiones completadas todavía.
                                        </td>
                                    </tr>
                                ) : (
                                    recentSessions.map((session) => (
                                        <tr key={session.id} className="border-b border-slate-100 hover:bg-slate-50/60 text-sm transition-colors">
                                            <td className="px-5 py-3.5 font-semibold text-slate-700">
                                                {formatDate(session.finished_at || session.started_at)}
                                            </td>
                                            <td className="px-5 py-3.5 font-extrabold text-slate-900">
                                                {Math.round(session.score)} pts
                                            </td>
                                            <td className="px-5 py-3.5 text-slate-500 text-xs font-medium">
                                                {Math.floor(session.duration_seconds / 60)} min {session.duration_seconds % 60} seg
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                                    session.completed 
                                                        ? 'bg-sage-50 text-sage-700 border border-sage-200/60' 
                                                        : 'bg-warm-50 text-warm-700 border border-warm-200/60'
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${session.completed ? 'bg-sage-500' : 'bg-warm-500'}`}></span>
                                                    {session.completed ? 'Completada' : 'Incompleta'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </CaregiverLayout>
    );
}
