import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import CaregiverLayout from '../../Layouts/CaregiverLayout';
import { FileText, Download, CheckCircle, Plus, Loader2 } from 'lucide-react';

interface Report {
    id: number;
    filename: string;
    storage_path: string;
    generated_at: string;
}

interface PageProps {
    reports: Report[];
    flash?: {
        status?: string;
    };
    errors?: Record<string, string>;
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
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Reportes de Desempeño
                        </h1>
                        <p className="text-slate-500 text-sm mt-0.5 font-medium">
                            Genera y descarga reportes detallados en formato PDF.
                        </p>
                    </div>

                    <form onSubmit={handleGenerate}>
                        <button
                            type="submit"
                            disabled={processing}
                            className="py-3 px-5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-md shadow-indigo-100/50 hover:shadow-lg active:scale-[0.98] transition-all"
                        >
                            {processing ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <Plus size={16} />
                            )}
                            Generar Reporte PDF
                        </button>
                    </form>
                </div>

                {/* Flash Messages */}
                {flash?.status && (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm flex items-start gap-3 shadow-inner">
                        <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{flash.status}</span>
                    </div>
                )}

                {/* Report Info Intro Card */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 shadow-inner flex gap-4 items-start">
                    <div className="p-3 bg-white border border-slate-150 rounded-xl text-indigo-500 shrink-0">
                        <FileText size={24} />
                    </div>
                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-700">
                            ¿Qué incluye este reporte?
                        </h3>
                        <p className="text-slate-600 text-xs leading-normal font-medium">
                            El reporte PDF consolida el historial de entrenamientos, la racha de constancia, la puntuación media y el desglose de fortalezas por cada área cognitiva. Es ideal para compartir con terapeutas, médicos o conservar como registro personal.
                        </p>
                    </div>
                </div>

                {/* Reports List */}
                <div className="flex flex-col gap-3">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
                        Reportes Generados
                    </h2>

                    {reports.length === 0 ? (
                        <div className="border border-slate-200/60 rounded-2xl p-8 text-center text-slate-400 font-medium text-sm bg-slate-50/20">
                            No se registran reportes guardados en la nube. ¡Haz clic en "Generar Reporte PDF" arriba para crear el primero!
                        </div>
                    ) : (
                        reports.map((report) => (
                            <div 
                                key={report.id} 
                                className="p-5 rounded-2xl border border-slate-200/60 bg-white hover:bg-slate-50/20 transition-all flex items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="p-2.5 bg-rose-50 text-rose-500 rounded-xl">
                                        <FileText size={20} />
                                    </div>
                                    <div className="flex flex-col gap-0.5 min-w-0">
                                        <span className="text-sm font-bold text-slate-700 truncate">
                                            {report.filename}
                                        </span>
                                        <span className="text-xs font-semibold text-slate-400">
                                            Generado el {formatDate(report.generated_at)}
                                        </span>
                                    </div>
                                </div>

                                <a
                                    href={report.storage_path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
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
