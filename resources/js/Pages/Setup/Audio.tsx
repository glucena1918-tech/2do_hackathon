import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { Volume2, VolumeX, Play, ArrowLeft } from 'lucide-react';

export default function Audio({ voiceEnabled, speechSpeed }: { voiceEnabled: boolean, speechSpeed: string }) {
    const { data, setData, post, processing } = useForm({
        voice_enabled: voiceEnabled !== false,
        speech_speed: speechSpeed || 'medium',
    });

    const testVoice = () => {
        if (!window.speechSynthesis) {
            alert('Tu dispositivo no soporta lectura de voz.');
            return;
        }
        window.speechSynthesis.cancel();
        
        const speedText = data.speech_speed === 'slow' ? 'lenta' : 'normal';
        const text = `Hola. Esta es la voz de apoyo de Mente Activa. Está configurada en velocidad ${speedText}.`;
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = data.speech_speed === 'slow' ? 0.75 : 1.0;
        
        window.speechSynthesis.speak(utterance);
    };

    const handleVoiceToggle = (enabled: boolean) => {
        setData('voice_enabled', enabled);
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const text = enabled ? 'Voz de lectura activada' : 'Voz desactivada';
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleSpeedToggle = (speed: 'slow' | 'medium') => {
        setData('speech_speed', speed);
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const text = speed === 'slow' ? 'Velocidad de voz lenta' : 'Velocidad de voz normal';
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'es-ES';
            utterance.rate = speed === 'slow' ? 0.75 : 1.0;
            window.speechSynthesis.speak(utterance);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('setup.audio'));
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Audio" />

            <div className="blob-1 -top-32 -left-32 opacity-40" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Header Indicator */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                        Paso 2 de 2
                    </span>
                    <Volume2 className="text-brand-500" size={20} />
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-6 py-6 gap-5 justify-center">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-hero mx-auto flex items-center justify-center shadow-glow-brand mb-3">
                            <Volume2 size={28} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                            Voz de Lectura
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium text-sm leading-relaxed max-w-[280px] mx-auto">
                            La aplicación puede leer las instrucciones en voz alta para ti.
                        </p>
                    </div>

                    {/* Enable / Disable Voice */}
                    <div className="flex flex-col gap-2 animate-fade-in-up-delay">
                        <span className="text-sm font-bold text-slate-700">
                            1. Voz de lectura:
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => handleVoiceToggle(true)}
                                className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center gap-2 transition-all duration-200 ${
                                    data.voice_enabled
                                        ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-glow-brand'
                                        : 'border-slate-200 bg-white text-slate-500'
                                }`}
                            >
                                <Volume2 size={18} />
                                Activa
                            </button>
                            <button
                                type="button"
                                onClick={() => handleVoiceToggle(false)}
                                className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center gap-2 transition-all duration-200 ${
                                    !data.voice_enabled
                                        ? 'border-slate-400 bg-slate-100 text-slate-600 shadow-sm'
                                        : 'border-slate-200 bg-white text-slate-400'
                                }`}
                            >
                                <VolumeX size={18} />
                                Desactivada
                            </button>
                        </div>
                    </div>

                    {/* Voice Speed */}
                    {data.voice_enabled && (
                        <div className="flex flex-col gap-2 animate-fade-in-up-delay-2">
                            <span className="text-sm font-bold text-slate-700">
                                2. Velocidad de la voz:
                            </span>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => handleSpeedToggle('slow')}
                                    className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center transition-all duration-200 ${
                                        data.speech_speed === 'slow'
                                            ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-glow-brand'
                                            : 'border-slate-200 bg-white text-slate-500'
                                    }`}
                                >
                                    Lenta
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSpeedToggle('medium')}
                                    className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center transition-all duration-200 ${
                                        data.speech_speed === 'medium'
                                            ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-glow-brand'
                                            : 'border-slate-200 bg-white text-slate-500'
                                    }`}
                                >
                                    Normal
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Test Voice Button */}
                    {data.voice_enabled && (
                        <button
                            type="button"
                            onClick={testVoice}
                            className="w-full py-4 px-6 glass-card border-2 border-brand-200 text-brand-700 rounded-2xl text-base font-bold flex items-center justify-center gap-2 hover:bg-brand-50 transition-all duration-200 active:scale-[0.98] animate-fade-in-up-delay-2"
                        >
                            <Play size={18} className="fill-brand-600 text-brand-600" />
                            Probar Voz de Apoyo
                        </button>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 mt-3 animate-fade-in-up-delay-3">
                        <Link 
                            href={route('setup.accessibility')} 
                            className="w-1/3 py-4 px-4 border-2 border-slate-200 text-slate-600 hover:bg-slate-50 text-lg font-bold rounded-2xl flex items-center justify-center active:scale-95 transition-all text-center"
                        >
                            Atrás
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 btn-primary text-lg py-4"
                        >
                            Continuar
                        </button>
                    </div>
                </form>

                <div className="text-center px-6 pb-6">
                    <p className="text-xs text-slate-400 font-medium">
                        Puedes modificar el audio usando el icono de bocina en la barra superior en cualquier momento.
                    </p>
                </div>
            </div>
        </div>
    );
}
