import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Mail, AlertCircle, CheckCircle, ShieldAlert, Loader2, LifeBuoy } from 'lucide-react';

export default function RecoverAccess({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('recover-access'));
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Recuperar PIN" />

            <div className="blob-1 -top-32 -right-32 opacity-40" />
            <div className="blob-3 bottom-10 -left-20 opacity-30" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Header bar */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('login')} className="p-2 hover:bg-white/50 rounded-xl text-slate-500 transition-colors">
                        <ArrowLeft size={22} />
                    </Link>
                    <span className="text-xs font-bold text-warm-600 bg-warm-50 px-3 py-1 rounded-full flex items-center gap-1">
                        <LifeBuoy size={12} />
                        Ayuda de Acceso
                    </span>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-6 py-6 gap-5 justify-center">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-warm mx-auto flex items-center justify-center shadow-glow-warm mb-3">
                            <ShieldAlert size={28} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                            ¿Olvidaste tu PIN?
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm leading-relaxed max-w-[280px] mx-auto">
                            No te preocupes. Tu familiar o cuidador registrado puede crear un nuevo PIN para ti.
                        </p>
                    </div>

                    {status && (
                        <div className="p-4 rounded-2xl bg-sage-50 border border-sage-200 text-sage-700 text-sm flex items-start gap-3 shadow-sm animate-bounce-in">
                            <CheckCircle size={20} className="text-sage-500 shrink-0 mt-0.5" />
                            <span className="font-semibold">{status}</span>
                        </div>
                    )}

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay">
                        <label htmlFor="email" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Mail size={14} className="text-warm-500" />
                            Correo electrónico de tu cuidador:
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
                                className="input-premium-icon focus:border-warm-400 focus:ring-warm-100"
                                placeholder="cuidador@correo.com"
                                required
                            />
                        </div>
                        {errors.email && (
                            <span className="text-coral-500 text-xs font-bold">{errors.email}</span>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="btn-primary py-4 text-base animate-fade-in-up-delay-2"
                        style={{ background: 'linear-gradient(135deg, #ff9838 0%, #fe7b11 50%, #ef5f07 100%)' }}
                    >
                        {processing ? (
                            <Loader2 size={20} className="animate-spin" />
                        ) : (
                            <LifeBuoy size={20} />
                        )}
                        {processing ? 'Enviando...' : 'Pedir ayuda a mi cuidador'}
                    </button>
                </form>

                {/* Footer Guide */}
                <div className="px-6 pb-6 animate-fade-in-up-delay-3">
                    <div className="glass-card rounded-2xl p-4 border border-white/60">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                            <AlertCircle size={13} className="text-warm-500" />
                            ¿Cómo funciona?
                        </h3>
                        <p className="text-slate-500 text-xs leading-relaxed font-medium">
                            Enviaremos una solicitud a tu cuidador. Él podrá ingresar a la aplicación y entregarte un PIN temporal o configurar uno nuevo directamente contigo.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
