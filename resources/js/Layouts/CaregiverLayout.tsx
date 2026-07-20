import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { LayoutDashboard, FileText, ArrowLeft, LogOut, Heart, Users } from 'lucide-react';

interface User {
    id: number;
    first_name: string;
    nickname?: string;
    avatar?: string;
}

export default function CaregiverLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props as any;
    const user = auth.user;

    const handleLogout = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans selection:bg-indigo-100">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs px-6 py-3.5 flex justify-between items-center max-w-5xl mx-auto w-full">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-indigo flex items-center justify-center text-white shadow-md shadow-indigo-200">
                        <Users size={20} />
                    </div>
                    <div>
                        <span className="font-black text-slate-900 tracking-tight text-base block leading-none">
                            Recuerdo <span className="text-indigo-600">Activo</span>
                        </span>
                        <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-1 block">
                            Portal del Cuidador
                        </span>
                    </div>
                </div>

                {/* Patient Badge */}
                {user && (
                    <div className="bg-sky-50 border border-sky-100/80 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-xs">
                        <Heart size={14} className="fill-sky-500 text-sky-500 animate-pulse-gentle" />
                        <span className="text-xs font-bold text-sky-800">
                            Paciente: <strong className="font-extrabold text-sky-900">{user.nickname || user.first_name}</strong>
                        </span>
                    </div>
                )}
                
                {/* Logout Button */}
                <form onSubmit={handleLogout} className="inline">
                    <button 
                        type="submit"
                        className="py-2 px-3.5 text-xs font-bold text-slate-500 hover:text-coral-600 rounded-xl hover:bg-coral-50 transition-all flex items-center gap-1.5 border border-transparent hover:border-coral-100"
                    >
                        <LogOut size={16} />
                        Salir
                    </button>
                </form>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-5xl mx-auto bg-white shadow-soft-xl border-x border-slate-200/50 flex flex-col md:flex-row min-h-[calc(100vh-73px)] pb-16">
                
                {/* Sidebar Navigation */}
                <nav className="w-full md:w-60 border-b md:border-b-0 md:border-r border-slate-100 p-4 flex flex-row md:flex-col gap-2 shrink-0 overflow-x-auto bg-slate-50/50">
                    <Link 
                        href={route('caregiver.dashboard')} 
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 flex-1 md:flex-initial justify-center md:justify-start ${
                            route().current('caregiver.dashboard') 
                                ? 'bg-gradient-indigo text-white shadow-md shadow-indigo-100' 
                                : 'text-slate-500 hover:bg-white hover:text-slate-800 border border-transparent hover:border-slate-200/60'
                        }`}
                    >
                        <LayoutDashboard size={18} />
                        Resumen General
                    </Link>

                    <Link 
                        href={route('caregiver.reports')} 
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 flex-1 md:flex-initial justify-center md:justify-start ${
                            route().current('caregiver.reports') 
                                ? 'bg-gradient-indigo text-white shadow-md shadow-indigo-100' 
                                : 'text-slate-500 hover:bg-white hover:text-slate-800 border border-transparent hover:border-slate-200/60'
                        }`}
                    >
                        <FileText size={18} />
                        Reportes PDF
                    </Link>

                    <Link 
                        href={route('home') + '?simulate_elder=1'} 
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 justify-center md:justify-start flex-1 md:flex-initial border border-emerald-100 mt-auto"
                    >
                        <ArrowLeft size={18} />
                        Ir a la App Mayor
                    </Link>
                </nav>

                {/* Page Content */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
