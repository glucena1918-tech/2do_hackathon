import React from 'react';
import { Head, Link } from '@inertiajs/react';
import CaregiverLayout from '../../Layouts/CaregiverLayout';
import ProgressCard from '../../Components/ProgressCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calendar, Brain, Award, Zap, Clock, TrendingUp } from 'lucide-react';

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
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        ¡Hola, {caregiver.name}!
                    </h1>
                    <p className="text-slate-500 text-sm mt-0.5 font-medium">
                        Aquí puedes supervisar y dar seguimiento al entrenamiento cognitivo diario de tu familiar.
                    </p>
                </div>

                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ProgressCard
                        title="Racha de constancia"
                        value={`${streakInfo.streak} días`}
                        description="Días consecutivos que ha practicado."
                        icon={<Zap size={20} className="fill-amber-300 text-amber-300" />}
                        color="amber"
                    />

                    <ProgressCard
                        title="Sesiones totales"
                        value={`${streakInfo.total} completadas`}
                        description="Entrenamientos realizados en total."
                        icon={<Calendar size={20} />}
                        color="sky"
                    />
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                    {/* Trend Line Chart */}
                    <div className="border border-slate-200/80 rounded-2xl p-5 bg-slate-50/50 shadow-inner flex flex-col gap-3">
                        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1 flex items-center gap-1.5">
                            <TrendingUp size={14} className="text-indigo-500" />
                            Tendencia de Puntos Semanal
                        </h2>
                        
                        <div className="w-full h-48 mt-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={weeklyTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <Tooltip />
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
                    <div className="border border-slate-200/80 rounded-2xl p-5 bg-slate-50/50 shadow-inner flex flex-col gap-3">
                        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1 flex items-center gap-1.5">
                            <Brain size={14} className="text-sky-500" />
                            Fortalezas por Área Cognitiva
                        </h2>
                        
                        <div className="w-full h-48 mt-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryAverages} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} fontWeight="bold" />
                                    <Tooltip />
                                    <Bar 
                                        dataKey="valor" 
                                        fill="#0ea5e9" 
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Recent Sessions Table */}
                <div className="border border-slate-200/70 rounded-2xl overflow-hidden mt-2">
                    <div className="bg-slate-50 border-b border-slate-200/70 px-5 py-4 flex justify-between items-center">
                        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <Clock size={16} className="text-slate-500" />
                            Últimos entrenamientos del paciente
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200/50 text-[11px] font-bold text-slate-400 uppercase bg-slate-50/30">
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
                                        <tr key={session.id} className="border-b border-slate-100 hover:bg-slate-50/40 text-sm">
                                            <td className="px-5 py-3.5 font-semibold text-slate-600">
                                                {formatDate(session.finished_at || session.started_at)}
                                            </td>
                                            <td className="px-5 py-3.5 font-bold text-slate-800">
                                                {Math.round(session.score)} puntos
                                            </td>
                                            <td className="px-5 py-3.5 text-slate-500">
                                                {Math.floor(session.duration_seconds / 60)} min {session.duration_seconds % 60} seg
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                                    session.completed 
                                                        ? 'bg-emerald-50 text-emerald-700' 
                                                        : 'bg-amber-50 text-amber-700'
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${session.completed ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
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
