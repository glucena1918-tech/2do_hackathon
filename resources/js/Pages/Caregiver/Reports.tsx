import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import CaregiverLayout from '../../Layouts/CaregiverLayout';
import { FileText, Download, CheckCircle, Plus, Loader2, Sparkles } from 'lucide-react';

interface Report {
    id: number;
    filename: string;
    storage_path: string;
    generated_at: string;
}

export default function Reports({ reports }: { reports: Report[] }) {
    const { flash } = usePage<any>().props;
    const { post, processing } = useForm({});

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('caregiver.reports.generate'));
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <CaregiverLayout>
            <Head title="Reportes PDF" />

            <div className="flex flex-col gap-6 w-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in-up">
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                            Reportes de <span className="text-indigo-600">Desempeño</span>
                        </h1>
                        <p className="text-slate-500 text-sm mt-0.5 font-medium leading-relaxed">
                            Genera y descarga reportes detallados en formato PDF.
                        </p>
                    </div>

                    <form onSubmit={handleGenerate}>
                        <button
                            type="submit"
                            disabled={processing}
                            className="py-3 px-5 bg-gradient-indigo text-white rounded-2xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-200/50 hover:shadow-xl active:scale-[0.98] transition-all disabled:opacity-50"
                        >
                            {processing ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <Plus size={16} />
                            )}
                            {processing ? 'Generando PDF...' : 'Generar Reporte PDF'}
                        </button>
                    </form>
                </div>

                {/* Flash Messages */}
                {flash?.status && (
                    <div className="p-4 rounded-2xl bg-sage-50 border border-sage-200 text-sage-800 text-sm flex items-start gap-3 shadow-xs animate-bounce-in">
                        <CheckCircle size={18} className="text-sage-500 shrink-0 mt-0.5" />
                        <span className="font-semibold">{flash.status}</span>
                    </div>
                )}

                {/* Report Info Intro Card */}
                <div className="glass-card rounded-3xl p-5 border border-indigo-100/80 shadow-xs flex gap-4 items-start animate-fade-in-up-delay">
                    <div className="p-3 bg-gradient-indigo text-white rounded-2xl shadow-sm shrink-0">
                        <FileText size={22} />
                    </div>
                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-800">
                            ¿Qué incluye este reporte?
                        </h3>
                        <p className="text-slate-500 text-xs leading-relaxed font-medium">
                            El reporte PDF consolida el historial de entrenamientos, la racha de constancia, la puntuación media y el desglose de fortalezas por cada área cognitiva. Es ideal para compartir con terapeutas, médicos o conservar como registro personal.
                        </p>
                    </div>
                </div>

                {/* Reports List */}
                <div className="flex flex-col gap-3 animate-fade-in-up-delay-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
                        Reportes Generados
                    </span>

                    {reports.length === 0 ? (
                        <div className="glass-card rounded-3xl p-8 text-center text-slate-400 font-medium text-sm border border-slate-200/60">
                            No se registran reportes guardados en la nube. ¡Haz clic en "Generar Reporte PDF" arriba para crear el primero!
                        </div>
                    ) : (
                        reports.map((report) => (
                            <div 
                                key={report.id} 
                                className="glass-card p-5 rounded-3xl border border-slate-200/60 hover:border-indigo-200 transition-all flex items-center justify-between gap-4 shadow-xs hover:shadow-md"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="p-3 bg-coral-50 text-coral-500 rounded-2xl border border-coral-100 shrink-0">
                                        <FileText size={20} />
                                    </div>
                                    <div className="flex flex-col gap-0.5 min-w-0">
                                        <span className="text-sm font-bold text-slate-800 truncate">
                                            {report.filename}
                                        </span>
                                        <span className="text-xs font-medium text-slate-400">
                                            Generado el {formatDate(report.generated_at)}
                                        </span>
                                    </div>
                                </div>

                                <a
                                    href={report.storage_path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-4 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
                                >
                                    <Download size={14} />
                                    Descargar PDF
                                </a>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </CaregiverLayout>
    );
}
