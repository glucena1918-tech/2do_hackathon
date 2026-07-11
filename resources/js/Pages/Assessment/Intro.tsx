import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Brain, Volume2, Sparkles } from 'lucide-react';
import LargeButton from '../../Components/LargeButton';
import AudioButton from '../../Components/AudioButton';

export default function Intro() {
    const textToSpeak = "¡Hola! Te damos la bienvenida a tu evaluación inicial. Vamos a realizar seis juegos sencillos y agradables que nos ayudarán a elegir los ejercicios ideales para ti. No hay respuestas incorrectas, lo importante es participar y mantener tu mente activa. ¿Comenzamos?";

    // Play TTS on mount if voice is enabled by default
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
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Evaluación Inicial" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Header title */}
                <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-400">Preparación</span>
                    <Sparkles className="text-amber-500 animate-spin" style={{ animationDuration: '6s' }} size={24} />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-center gap-6 my-6">
                    <div className="text-center">
                        <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-sm text-4xl mb-4">
                            🌟
                        </div>
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
                            Tu primer juego
                        </h1>
                        <p className="text-slate-500 mt-2 font-medium">
                            Comencemos con unos ejercicios divertidos para configurar la app.
                        </p>
                    </div>

                    {/* Speech helper card */}
                    <div className="p-5 rounded-3xl border border-slate-100 bg-emerald-50/50 flex gap-3 shadow-inner items-start">
                        <div className="flex-1 flex flex-col gap-1 min-w-0">
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                Escucha atentamente:
                            </span>
                            <p className="text-slate-700 text-lg font-bold leading-normal">
                                Vamos a realizar 6 juegos sencillos para conocer las áreas cognitivas que más te gustan. ¡Relájate y diviértete!
                            </p>
                        </div>
                        <AudioButton textToSpeak={textToSpeak} />
                    </div>

                    {/* Disclaimer card */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                            ⚠️ <strong>Recuerda:</strong> Esta actividad es un apoyo para mantener la mente activa y no sustituye la valoración de un profesional sanitario. No emite diagnósticos médicos.
                        </p>
                    </div>
                </div>

                {/* Action button */}
                <div className="flex flex-col gap-2">
                    <Link href={route('assessment.exercise')}>
                        <LargeButton variant="success">
                            Empezar los juegos
                        </LargeButton>
                    </Link>
                </div>
            </div>
        </div>
    );
}
