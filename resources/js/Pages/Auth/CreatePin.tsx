import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Brain, ArrowLeft, Delete, KeyRound, Loader2 } from 'lucide-react';

export default function CreatePin() {
    const { data, setData, post, processing, errors } = useForm({
        pin: '',
    });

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
        post(route('register.pin'));
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Crear PIN" />

            <div className="blob-1 -top-32 -left-32 opacity-40" />
            <div className="blob-2 bottom-10 -right-20 opacity-30" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Header bar */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('register')} className="p-2 hover:bg-white/50 rounded-xl text-slate-500 transition-colors">
                        <ArrowLeft size={22} />
                    </Link>
                    <span className="text-xs font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full">
                        Paso 2 de 2
                    </span>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-5 py-6 gap-5 justify-center">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-sage mx-auto flex items-center justify-center shadow-glow-sage mb-3">
                            <KeyRound size={28} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                            Elige tu PIN
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm leading-relaxed max-w-[280px] mx-auto">
                            Elige 4 números fáciles de recordar. Los usarás para entrar cada día.
                        </p>
                    </div>

                    {/* PIN Input Display */}
                    <div className="flex flex-col gap-2 animate-fade-in-up-delay">
                        <div className="flex justify-center gap-3.5 my-2">
                            {[0, 1, 2, 3].map((index) => (
                                <div
                                    key={index}
                                    className={`w-14 h-16 border-2 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-300 ${
                                        data.pin.length > index
                                            ? 'border-sage-400 bg-sage-50 text-sage-700 shadow-glow-sage scale-105'
                                            : data.pin.length === index
                                              ? 'border-sage-300 bg-white animate-pulse'
                                              : 'border-slate-200 bg-white text-slate-300'
                                    }`}
                                >
                                    {data.pin.length > index ? data.pin[index] : ''}
                                </div>
                            ))}
                        </div>
                        {errors.pin && (
                            <span className="text-coral-500 text-xs font-bold text-center">{errors.pin}</span>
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
                                    className="py-3 text-xl font-black bg-white/80 active:bg-sage-50 hover:bg-slate-50 text-slate-700 rounded-xl shadow-sm border border-slate-100 transition-all active:scale-95"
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
                                className="py-3 text-xl font-black bg-white/80 active:bg-sage-50 text-slate-700 rounded-xl shadow-sm border border-slate-100 transition-all active:scale-95"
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
                        disabled={processing || data.pin.length < 4}
                        className="btn-sage text-xl py-5 animate-fade-in-up-delay-3"
                    >
                        {processing ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : (
                            <Brain size={24} />
                        )}
                        {processing ? 'Creando PIN...' : 'Crear PIN y Comenzar'}
                    </button>
                </form>

                <div className="text-center px-6 pb-6">
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        El cuidador o familiar podrá ayudarte si olvidas este PIN.
                    </p>
                </div>
            </div>
        </div>
    );
}
