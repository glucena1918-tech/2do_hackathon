import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Brain, ArrowLeft, Delete, User, Loader2 } from 'lucide-react';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        pin: '',
    });

    // Virtual Numeric Keyboard handler for PIN
    const handleNumPress = (num: string) => {
        if (data.pin.length < 4) {
            setData('pin', data.pin + num);
        }
    };

    const handleBackspace = () => {
        setData('pin', data.pin.slice(0, -1));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('pin'),
        });
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Ingresar" />

            <div className="blob-1 -top-32 -right-32 opacity-40" />
            <div className="blob-2 bottom-20 -left-20 opacity-30" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Glass header bar */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('welcome')} className="p-2 hover:bg-white/50 rounded-xl text-slate-500 transition-colors">
                        <ArrowLeft size={22} />
                    </Link>
                    <span className="text-xs font-bold text-brand-500 bg-brand-50 px-3 py-1 rounded-full">
                        Paso 1 de 1
                    </span>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-5 py-6 gap-5">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-hero mx-auto flex items-center justify-center shadow-glow-brand mb-4">
                            <Brain size={28} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                            Ingresar
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm">
                            Escribe tu nombre y digita tu PIN de 4 números.
                        </p>
                    </div>

                    {/* Name Input */}
                    <div className="flex flex-col gap-1.5 animate-fade-in-up-delay">
                        <label htmlFor="first_name" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <User size={14} className="text-brand-500" />
                            Tu Nombre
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
                            <span className="text-coral-500 text-xs font-bold mt-0.5">{errors.first_name}</span>
                        )}
                    </div>

                    {/* PIN Input */}
                    <div className="flex flex-col gap-2 animate-fade-in-up-delay">
                        <label className="text-sm font-bold text-slate-700">
                            Tu PIN de 4 números
                        </label>

                        {/* PIN display dots */}
                        <div className="flex justify-center gap-3.5 my-1">
                            {[0, 1, 2, 3].map((index) => (
                                <div
                                    key={index}
                                    className={`w-14 h-14 border-2 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                                        data.pin.length > index
                                            ? 'border-brand-400 bg-brand-50 shadow-glow-brand scale-105'
                                            : data.pin.length === index
                                              ? 'border-brand-300 bg-white animate-pulse'
                                              : 'border-slate-200 bg-white'
                                    }`}
                                >
                                    {data.pin.length > index && (
                                        <div className="w-3.5 h-3.5 rounded-full bg-gradient-brand animate-bounce-in" />
                                    )}
                                </div>
                            ))}
                        </div>
                        {errors.first_name && (
                            <span className="text-coral-500 text-xs font-bold text-center">{errors.first_name}</span>
                        )}
                    </div>

                    {/* Compact Virtual Numeric Pad */}
                    <div className="glass-card rounded-3xl p-3 flex flex-col gap-2 animate-fade-in-up-delay-2">
                        <div className="grid grid-cols-3 gap-1.5">
                            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                                <button
                                    key={num}
                                    type="button"
                                    onClick={() => handleNumPress(num)}
                                    className="py-3 text-xl font-black bg-white/80 active:bg-brand-50 hover:bg-slate-50 text-slate-700 rounded-xl shadow-sm border border-slate-100 transition-all active:scale-95"
                                >
                                    {num}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => setData('pin', '')}
                                className="py-3 text-xs font-bold bg-white/80 active:bg-coral-50 text-coral-500 rounded-xl shadow-sm border border-slate-100 transition-all active:scale-95"
                            >
                                Borrar
                            </button>
                            <button
                                type="button"
                                onClick={() => handleNumPress('0')}
                                className="py-3 text-xl font-black bg-white/80 active:bg-brand-50 text-slate-700 rounded-xl shadow-sm border border-slate-100 transition-all active:scale-95"
                            >
                                0
                            </button>
                            <button
                                type="button"
                                onClick={handleBackspace}
                                className="py-3 font-bold bg-white/80 active:bg-slate-100 text-slate-500 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center transition-all active:scale-95"
                            >
                                <Delete size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing || data.first_name.trim() === '' || data.pin.length < 4}
                        className="btn-primary text-xl py-5 animate-fade-in-up-delay-3"
                    >
                        {processing ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : (
                            <Brain size={24} />
                        )}
                        {processing ? 'Ingresando...' : 'Entrar'}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="flex flex-col gap-2 items-center text-center px-5 pb-6">
                    <Link href={route('register')} className="text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors">
                        ¿No tienes una cuenta? Regístrate aquí
                    </Link>
                    <Link href={route('recover-access')} className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors">
                        Olvidé mi PIN / Ayuda del Cuidador
                    </Link>
                </div>
            </div>
        </div>
    );
}
