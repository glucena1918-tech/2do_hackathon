import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Users, ArrowLeft, Mail, Lock } from 'lucide-react';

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
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Ingreso Cuidador" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-6 py-8 justify-between">
                
                {/* Back Button */}
                <div className="flex items-center justify-between">
                    <Link href={route('welcome')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <ArrowLeft size={24} />
                    </Link>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-6 gap-6">
                    <div className="text-center">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-sm">
                            <Users size={32} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-4">
                            Portal del Cuidador
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium text-sm">
                            Ingresa para ver el progreso, reportes y configurar el perfil del adulto mayor.
                        </p>
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-bold text-slate-700">
                            Correo Electrónico:
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <Mail size={18} />
                            </div>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full py-3.5 pl-10 pr-4 text-base border border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                                placeholder="cuidador@correo.com"
                                required
                            />
                        </div>
                        {errors.email && (
                            <span className="text-rose-500 text-xs font-bold mt-1">{errors.email}</span>
                        )}
                    </div>

                    {/* Password Input */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="password" className="text-sm font-bold text-slate-700">
                            Contraseña:
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <Lock size={18} />
                            </div>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full py-3.5 pl-10 pr-4 text-base border border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {errors.password && (
                            <span className="text-rose-500 text-xs font-bold mt-1">{errors.password}</span>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-4 px-6 mt-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl text-base font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        Ingresar al Portal
                    </button>
                </form>

                {/* Footer Links */}
                <div className="flex flex-col gap-2 items-center text-center mt-4 border-t border-slate-100 pt-4">
                    <Link href={route('caregiver.register')} className="text-sm font-bold text-indigo-600 hover:underline">
                        ¿No tienes una cuenta de cuidador? Regístrate aquí
                    </Link>
                    <Link href={route('recover-access')} className="text-xs font-semibold text-slate-500 hover:underline">
                        ¿Olvidaste tus credenciales?
                    </Link>
                </div>
            </div>
        </div>
    );
}
