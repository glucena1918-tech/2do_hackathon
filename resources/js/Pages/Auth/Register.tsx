import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, User, Calendar, Smile, Loader2 } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        first_name: '',
        nickname: '',
        birth_year: '',
    });

    const currentYear = new Date().getFullYear();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Registrarse" />

            <div className="blob-1 -top-32 -left-32 opacity-40" />
            <div className="blob-2 bottom-10 -right-20 opacity-30" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Header bar */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('welcome')} className="p-2 hover:bg-white/50 rounded-xl text-slate-500 transition-colors">
                        <ArrowLeft size={22} />
                    </Link>
                    <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                        Paso 1 de 2
                    </span>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-6 py-6 gap-5 justify-center">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-hero mx-auto flex items-center justify-center shadow-glow-brand mb-3">
                            <User size={28} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                            Crear Cuenta
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm leading-relaxed">
                            Comencemos con tus datos básicos para personalizar tu experiencia.
                        </p>
                    </div>

                    {/* First Name */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay">
                        <label htmlFor="first_name" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <User size={14} className="text-brand-500" />
                            1. Tu primer nombre:
                        </label>
                        <input
                            type="text"
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            className="input-premium"
                            placeholder="Ej. Carmen"
                            autoComplete="off"
                            required
                        />
                        {errors.first_name && (
                            <span className="text-coral-500 text-xs font-bold">{errors.first_name}</span>
                        )}
                    </div>

                    {/* Nickname (Optional) */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay">
                        <label htmlFor="nickname" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Smile size={14} className="text-brand-500" />
                            2. Apodo o cómo te gusta que te llamen (opcional):
                        </label>
                        <input
                            type="text"
                            id="nickname"
                            name="nickname"
                            value={data.nickname}
                            onChange={(e) => setData('nickname', e.target.value)}
                            className="input-premium"
                            placeholder="Ej. Carmencita"
                            autoComplete="off"
                        />
                        {errors.nickname && (
                            <span className="text-coral-500 text-xs font-bold">{errors.nickname}</span>
                        )}
                    </div>

                    {/* Birth Year */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay-2">
                        <label htmlFor="birth_year" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Calendar size={14} className="text-brand-500" />
                            3. Año en que naciste:
                        </label>
                        <input
                            type="number"
                            id="birth_year"
                            name="birth_year"
                            value={data.birth_year}
                            onChange={(e) => setData('birth_year', e.target.value)}
                            className="input-premium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            placeholder="Ej. 1955"
                            min="1900"
                            max={currentYear}
                            required
                        />
                        {errors.birth_year && (
                            <span className="text-coral-500 text-xs font-bold">{errors.birth_year}</span>
                        )}
                    </div>

                    {/* Next Button */}
                    <button
                        type="submit"
                        disabled={processing || data.first_name.trim() === '' || data.birth_year === ''}
                        className="btn-primary text-xl py-5 mt-2 animate-fade-in-up-delay-3"
                    >
                        {processing ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : (
                            <>
                                Siguiente paso
                                <ArrowRight size={22} />
                            </>
                        )}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="text-center px-6 pb-6">
                    <Link href={route('login')} className="text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors">
                        ¿Ya tienes una cuenta? Inicia sesión aquí
                    </Link>
                </div>
            </div>
        </div>
    );
}
