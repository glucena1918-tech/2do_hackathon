import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Heart, Brain, Users, Sparkles, Shield, ArrowRight } from 'lucide-react';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Bienvenido" />

            {/* Decorative background blobs */}
            <div className="blob-1 -top-20 -right-20 opacity-60" />
            <div className="blob-2 bottom-40 -left-20 opacity-50" />
            <div className="blob-3 top-1/2 right-10 opacity-40" />

            <div className="flex-1 app-shell flex flex-col px-6 py-8 justify-between relative z-10">

                {/* Header with Logo */}
                <div className="flex flex-col items-center text-center mt-6 animate-fade-in-up">
                    {/* Animated Brain Logo */}
                    <div className="relative">
                        <div className="w-24 h-24 rounded-[1.75rem] bg-gradient-hero flex items-center justify-center shadow-glow-brand animate-pulse-gentle">
                            <Brain size={44} className="text-white" strokeWidth={1.8} />
                        </div>
                        {/* Sparkle accent */}
                        <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-warm-400 flex items-center justify-center shadow-md animate-bounce-in">
                            <Sparkles size={14} className="text-white" />
                        </div>
                    </div>

                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mt-6 leading-tight">
                        Recuerdo<br />
                        <span className="text-gradient-brand">Activo</span>
                    </h1>
                    <p className="text-slate-500 mt-3 font-medium text-base leading-relaxed max-w-[280px]">
                        Pequeños ejercicios diarios para mantener tu mente activa y brillante.
                    </p>
                </div>

                {/* Feature Card with Glassmorphism */}
                <div className="glass-card rounded-3xl p-5 my-8 flex flex-col gap-4 shadow-soft-xl animate-fade-in-up-delay">
                    {/* Feature 1 */}
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-sm flex-shrink-0">
                            <Heart size={18} className="text-white fill-white/30" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-sm">Tu compañero diario</h3>
                            <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                                Ejercicios divertidos, sin presiones y con voz de apoyo.
                            </p>
                        </div>
                    </div>
                    {/* Feature 2 */}
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-sage flex items-center justify-center shadow-sm flex-shrink-0">
                            <Sparkles size={18} className="text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-sm">Se adapta a ti</h3>
                            <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                                La dificultad se ajusta según tu progreso, sin frustración.
                            </p>
                        </div>
                    </div>
                    {/* Feature 3 */}
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-warm flex items-center justify-center shadow-sm flex-shrink-0">
                            <Shield size={18} className="text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-sm">Seguimiento para la familia</h3>
                            <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                                Tu cuidador puede ver tu progreso desde su propio panel.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3.5 mb-6 animate-fade-in-up-delay-2">
                    {/* Primary CTA - Elder */}
                    <Link
                        href={route('login')}
                        className="btn-primary text-xl py-5 group"
                    >
                        <Brain size={24} />
                        Comenzar a Entrenar
                        <ArrowRight size={20} className="ml-auto opacity-60 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {/* Secondary CTA - Caregiver */}
                    <Link
                        href={route('caregiver.login')}
                        className="btn-secondary"
                    >
                        <Users size={22} className="text-brand-500" />
                        Soy familiar o cuidador
                    </Link>
                </div>

                {/* Footer Disclaimer */}
                <div className="text-center animate-fade-in-up-delay-3">
                    <p className="text-[11px] text-slate-400 leading-relaxed max-w-[300px] mx-auto">
                        Esta aplicación es un apoyo para mantener la mente activa y no sustituye la valoración de un profesional sanitario.
                    </p>
                </div>
            </div>
        </div>
    );
}
