import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Heart, Brain, Users } from 'lucide-react';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Bienvenido" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-6 py-10 justify-between">
                {/* Header Logo */}
                <div className="flex flex-col items-center text-center mt-4">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-sky-400 to-sky-600 flex items-center justify-center text-white text-4xl shadow-md shadow-sky-200 animate-pulse">
                        🧠
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-6">
                        Recuerdo Activo
                    </h1>
                    <p className="text-slate-500 mt-2 font-medium">
                        Pequeños ejercicios diarios para mantener tu mente activa.
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-sky-50/70 border border-sky-100/60 rounded-3xl p-5 my-8 flex flex-col gap-3 shadow-inner">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-full text-sky-500 shadow-sm">
                            <Heart size={20} className="fill-sky-500 text-sky-500" />
                        </div>
                        <h2 className="font-bold text-slate-700 text-lg">Tu compañero diario</h2>
                    </div>
                    <p className="text-slate-600 text-[15px] leading-relaxed">
                        Diseñado especialmente para ti. Ejercicios divertidos, sin presiones y con voz de apoyo.
                    </p>
                </div>

                {/* Option Buttons */}
                <div className="flex flex-col gap-4 mb-6">
                    {/* Elder Enter */}
                    <Link
                        href={route('login')}
                        className="w-full py-5 px-6 bg-sky-500 hover:bg-sky-600 text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-sky-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        <Brain size={24} />
                        Comenzar a Entrenar
                    </Link>

                    {/* Caregiver Enter */}
                    <Link
                        href={route('caregiver.login')}
                        className="w-full py-4 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-3xl text-lg font-bold flex items-center justify-center gap-3 transition-all duration-200 active:scale-[0.98]"
                    >
                        <Users size={22} className="text-slate-500" />
                        Soy familiar o cuidador
                    </Link>
                </div>

                {/* Footer Disclaimer */}
                <div className="text-center">
                    <p className="text-[11px] text-slate-400 leading-normal">
                        Esta aplicación es un apoyo para mantener la mente activa y no sustituye la valoración de un profesional sanitario.
                    </p>
                </div>
            </div>
        </div>
    );
}
