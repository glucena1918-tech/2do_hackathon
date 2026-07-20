import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Brain, Volume2, Sparkles, ArrowLeft } from 'lucide-react';
import LargeButton from '../../Components/LargeButton';
import AudioButton from '../../Components/AudioButton';

export default function Intro() {
    const textToSpeak = "¡Hola! Te damos la bienvenida a tu evaluación inicial. Vamos a realizar seis juegos sencillos y agradables que nos ayudarán a elegir los ejercicios ideales para ti. No hay respuestas incorrectas, lo importante es participar y mantener tu mente activa. ¿Comenzamos?";

    React.useEffect(() => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Evaluación Inicial" />

            <div className="blob-1 -top-32 -left-32 opacity-40" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Header bar with Back button */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('home')} className="p-2 hover:bg-white/50 rounded-xl text-slate-600 transition-colors flex items-center gap-1 font-bold text-xs">
                        <ArrowLeft size={20} />
                        <span>Atrás</span>
                    </Link>
                    <span className="text-xs font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Sparkles size={13} />
                        Evaluación Inicial
                    </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-center gap-5 px-6 py-6 animate-fade-in-up">
                    <div className="text-center">
                        <div className="w-18 h-18 w-[72px] h-[72px] rounded-3xl bg-gradient-sage text-white flex items-center justify-center mx-auto shadow-glow-sage mb-3 animate-bounce-in">
                            <Brain size={36} />
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
                            Tu primer juego
                        </h1>
                        <p className="text-slate-500 mt-1.5 font-medium text-sm leading-relaxed max-w-[280px] mx-auto">
                            Comencemos con unos ejercicios divertidos para personalizar tu plan.
                        </p>
                    </div>

                    {/* Speech helper card */}
                    <div className="glass-card rounded-3xl p-5 border border-sage-100/80 shadow-xs flex gap-3 items-start animate-fade-in-up-delay">
                        <div className="flex-1 flex flex-col gap-1 min-w-0">
                            <span className="text-[10px] font-bold text-sage-600 uppercase tracking-widest">
                                Escucha atentamente:
                            </span>
                            <p className="text-slate-800 text-base font-bold leading-relaxed">
                                Realizaremos 6 juegos sencillos para conocer tus áreas cognitivas favoritas. ¡Relájate y diviértete!
                            </p>
                        </div>
                        <AudioButton textToSpeak={textToSpeak} />
                    </div>

                    {/* Disclaimer card */}
                    <div className="glass-card rounded-2xl p-4 border border-white/60 text-center animate-fade-in-up-delay-2">
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                            ⚠️ <strong>Nota:</strong> Esta actividad es un apoyo para mantener la mente activa y no sustituye la valoración de un profesional sanitario. No emite diagnósticos médicos.
                        </p>
                    </div>
                </div>

                {/* Action button */}
                <div className="px-6 pb-6 animate-fade-in-up-delay-3">
                    <Link href={route('assessment.exercise')}>
                        <LargeButton variant="sage">
                            Empezar los juegos
                        </LargeButton>
                    </Link>
                </div>
            </div>
        </div>
    );
}
