import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { LayoutDashboard, FileText, ArrowLeft, LogOut, Heart } from 'lucide-react';

interface User {
    id: number;
    first_name: string;
    nickname?: string;
    avatar?: string;
}

interface PageProps {
    auth: {
        user: User;
    };
    [key: string]: any;
}

export default function CaregiverLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props as any;
    const user = auth.user;

    const handleLogout = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-150">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-sm px-6 py-4 flex justify-between items-center max-w-4xl mx-auto w-full">
                <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-base shadow-md shadow-indigo-200 font-bold">
                        👥
                    </span>
                    <div>
                        <span className="font-extrabold text-slate-800 tracking-tight text-base block leading-none">
                            Recuerdo Activo
                        </span>
                        <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mt-1 block">
                            Portal del Cuidador
                        </span>
                    </div>
                </div>

                {/* Profile managed display */}
                {user && (
                    <div className="bg-sky-50 border border-sky-100 px-3.5 py-1.5 rounded-full flex items-center gap-2">
                        <Heart size={14} className="fill-sky-500 text-sky-500" />
                        <span className="text-xs font-bold text-sky-700">
                            Paciente: <strong className="font-extrabold">{user.nickname || user.first_name}</strong>
                        </span>
                    </div>
                )}
                
                {/* Logout Button */}
                <form onSubmit={handleLogout} className="inline">
                    <button 
                        type="submit"
                        className="py-2 px-3 text-sm font-bold text-slate-500 hover:text-rose-500 rounded-xl hover:bg-rose-50 transition-all flex items-center gap-1.5"
                    >
                        <LogOut size={16} />
                        Salir
                    </button>
                </form>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-4xl mx-auto bg-white border-x border-slate-200/50 flex flex-col md:flex-row min-h-[calc(100vh-73px)] pb-16">
                
                {/* Desktop Sidebar Navigation / Mobile Sticky Top Header */}
                <nav className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-100 p-5 flex flex-row md:flex-col gap-2 shrink-0 overflow-x-auto">
                    {/* Dashboard */}
                    <Link 
                        href={route('caregiver.dashboard')} 
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all flex-1 md:flex-initial justify-center md:justify-start ${
                            route().current('caregiver.dashboard') 
                                ? 'bg-indigo-50 text-indigo-700' 
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                        }`}
                    >
                        <LayoutDashboard size={18} />
                        Resumen General
                    </Link>

                    {/* Reports */}
                    <Link 
                        href={route('caregiver.reports')} 
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all flex-1 md:flex-initial justify-center md:justify-start ${
                            route().current('caregiver.reports') 
                                ? 'bg-indigo-50 text-indigo-700' 
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                        }`}
                    >
                        <FileText size={18} />
                        Reportes PDF
                    </Link>

                    {/* Access Elder App (Simulate/Enter) */}
                    <Link 
                        href={route('home') + '?simulate_elder=1'} 
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all text-emerald-600 hover:bg-emerald-50/50 justify-center md:justify-start flex-1 md:flex-initial"
                    >
                        <ArrowLeft size={18} />
                        Ir a la App Mayor
                    </Link>
                </nav>

                {/* Dashboard content */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
