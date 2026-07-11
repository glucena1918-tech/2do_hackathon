import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Mail, AlertCircle, CheckCircle } from 'lucide-react';

export default function RecoverAccess({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('recover-access'));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Recuperar PIN" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-6 py-8 justify-between">
                
                {/* Back Button */}
                <div className="flex items-center justify-between">
                    <Link href={route('login')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <ArrowLeft size={24} />
                    </Link>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-6 gap-6">
                    <div className="text-center">
                        <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mx-auto shadow-sm">
                            <AlertCircle size={36} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-4">
                            ¿Olvidaste tu PIN?
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm leading-relaxed">
                            No te preocupes. Tu familiar o cuidador registrado puede crear un nuevo PIN para ti desde su portal.
                        </p>
                    </div>

                    {status && (
                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm flex items-start gap-3 shadow-inner">
                            <CheckCircle size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span>{status}</span>
                        </div>
                    )}

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-bold text-slate-700">
                            Escribe el correo electrónico de tu cuidador:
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
                                className="w-full py-3.5 pl-10 pr-4 text-base border border-slate-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors"
                                placeholder="cuidador@correo.com"
                                required
                            />
                        </div>
                        {errors.email && (
                            <span className="text-rose-500 text-xs font-bold mt-1">{errors.email}</span>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-4 px-6 mt-2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl text-base font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        Pedir ayuda a mi cuidador
                    </button>
                </form>

                {/* Footer Guide */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                        ¿Cómo funciona?
                    </h3>
                    <p className="text-slate-600 text-xs leading-normal">
                        Enviaremos una solicitud a tu cuidador. Él podrá ingresar a la aplicación y entregarte un PIN temporal o configurar uno nuevo directamente contigo.
                    </p>
                </div>
            </div>
        </div>
    );
}
