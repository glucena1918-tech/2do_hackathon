import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Users, ArrowLeft, Mail, Lock, Loader2, ShieldCheck } from 'lucide-react';

export default function CaregiverLogin() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('caregiver.login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-800 relative overflow-hidden"
             style={{ background: 'linear-gradient(160deg, #eef2ff 0%, #e0e7ff 30%, #f0fdf4 70%, #fefce8 100%)' }}>
            <Head title="Ingreso Cuidador" />

            <div className="blob-1 -top-20 -left-20 opacity-30" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
            <div className="blob-3 bottom-20 right-0 opacity-30" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Glass header */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('welcome')} className="p-2 hover:bg-white/50 rounded-xl text-slate-500 transition-colors">
                        <ArrowLeft size={22} />
                    </Link>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">
                        <ShieldCheck size={12} />
                        Portal Cuidador
                    </div>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center px-6 py-8 gap-6">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-18 h-18 w-[72px] h-[72px] rounded-2xl bg-gradient-indigo mx-auto flex items-center justify-center shadow-lg shadow-indigo-200/50 mb-4">
                            <Users size={32} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                            Portal del Cuidador
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm max-w-[260px] mx-auto leading-relaxed">
                            Ingresa para ver el progreso y reportes del adulto mayor.
                        </p>
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay">
                        <label htmlFor="email" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Mail size={13} className="text-indigo-500" />
                            Correo Electrónico
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <Mail size={16} />
                            </div>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="input-premium-icon focus:border-indigo-400 focus:ring-indigo-100"
                                placeholder="cuidador@correo.com"
                                required
                            />
                        </div>
                        {errors.email && (
                            <span className="text-coral-500 text-xs font-bold">{errors.email}</span>
                        )}
                    </div>

                    {/* Password Input */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay">
                        <label htmlFor="password" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Lock size={13} className="text-indigo-500" />
                            Contraseña
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <Lock size={16} />
                            </div>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="input-premium-icon focus:border-indigo-400 focus:ring-indigo-100"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {errors.password && (
                            <span className="text-coral-500 text-xs font-bold">{errors.password}</span>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-4 px-6 bg-gradient-indigo text-white rounded-2xl text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-indigo-200/50 hover:shadow-xl transition-all duration-300 active:scale-[0.97] disabled:opacity-50 animate-fade-in-up-delay-2"
                    >
                        {processing ? (
                            <Loader2 size={20} className="animate-spin" />
                        ) : (
                            <ShieldCheck size={20} />
                        )}
                        {processing ? 'Ingresando...' : 'Ingresar al Portal'}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="flex flex-col gap-2 items-center text-center px-6 pb-8 animate-fade-in">
                    <div className="w-full h-px bg-slate-200/60 mb-2" />
                    <Link href={route('caregiver.register')} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                        ¿No tienes una cuenta de cuidador? Regístrate aquí
                    </Link>
                    <Link href={route('recover-access')} className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors">
                        ¿Olvidaste tus credenciales?
                    </Link>
                </div>
            </div>
        </div>
    );
}
