import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { Volume2, VolumeX, Play } from 'lucide-react';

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
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Audio" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Header Indicator */}
                <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-400">Paso 2 de 2</span>
                    <Volume2 className="text-sky-500" size={24} />
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-6 gap-6">
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            Voz de Lectura
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium">
                            La aplicación puede leer las instrucciones en voz alta para ti.
                        </p>
                    </div>

                    {/* Enable / Disable Voice */}
                    <div className="flex flex-col gap-3">
                        <label className="text-lg font-bold text-slate-700">
                            1. Voz de lectura:
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => handleVoiceToggle(true)}
                                className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center gap-2 transition-all ${
                                    data.voice_enabled
                                        ? 'border-sky-500 bg-sky-50 text-sky-600 shadow-sm'
                                        : 'border-slate-200 bg-white text-slate-600'
                                }`}
                            >
                                <Volume2 size={20} />
                                Activa
                            </button>
                            <button
                                type="button"
                                onClick={() => handleVoiceToggle(false)}
                                className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center gap-2 transition-all ${
                                    !data.voice_enabled
                                        ? 'border-slate-400 bg-slate-100 text-slate-600 shadow-sm'
                                        : 'border-slate-200 bg-white text-slate-400'
                                }`}
                            >
                                <VolumeX size={20} />
                                Desactivada
                            </button>
                        </div>
                    </div>

                    {/* Voice Speed */}
                    {data.voice_enabled && (
                        <div className="flex flex-col gap-3 transition-all duration-200">
                            <label className="text-lg font-bold text-slate-700">
                                2. Velocidad de la voz:
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => handleSpeedToggle('slow')}
                                    className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center transition-all ${
                                        data.speech_speed === 'slow'
                                            ? 'border-sky-500 bg-sky-50 text-sky-600 shadow-sm'
                                            : 'border-slate-200 bg-white text-slate-500'
                                    }`}
                                >
                                    Lenta
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSpeedToggle('medium')}
                                    className={`py-4 px-4 rounded-2xl border-2 font-bold flex items-center justify-center transition-all ${
                                        data.speech_speed === 'medium'
                                            ? 'border-sky-500 bg-sky-50 text-sky-600 shadow-sm'
                                            : 'border-slate-200 bg-white text-slate-500'
                                    }`}
                                >
                                    Normal (Recomendada)
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Test Voice Button */}
                    {data.voice_enabled && (
                        <button
                            type="button"
                            onClick={testVoice}
                            className="w-full py-4 px-6 bg-slate-100 active:bg-slate-200 text-slate-700 border border-slate-200 rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition-all"
                        >
                            <Play size={18} className="fill-slate-700 text-slate-700" />
                            Probar Voz de Apoyo
                        </button>
                    )}

                    {/* Navigation Buttons (Atrás / Continuar) */}
                    <div className="flex gap-4 mt-4">
                        <Link 
                            href={route('setup.accessibility')} 
                            className="w-1/3 py-5 px-6 border-2 border-slate-200 text-slate-600 hover:bg-slate-50 text-xl font-bold rounded-3xl flex items-center justify-center active:scale-95 transition-all text-center"
                        >
                            Atrás
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 py-5 px-6 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-sky-100 transition-all duration-200 active:scale-[0.98]"
                        >
                            Continuar
                        </button>
                    </div>
                </form>

                <div className="text-center">
                    <p className="text-xs text-slate-400">
                        Puedes activar o desactivar la voz usando el icono de bocina en la barra superior en cualquier momento.
                    </p>
                </div>
            </div>
        </div>
    );
}
