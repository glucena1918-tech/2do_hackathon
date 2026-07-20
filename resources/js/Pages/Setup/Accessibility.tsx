import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Type, CheckCircle2, Sparkles } from 'lucide-react';

export default function Accessibility({ currentFontSize }: { currentFontSize: string }) {
    const { data, setData, post, processing } = useForm({
        font_size: currentFontSize || 'large',
    });

    const getPreviewClass = (size: string) => {
        switch (size) {
            case 'standard': return 'text-base';
            case 'large': return 'text-xl';
            case 'extra-large': return 'text-2xl';
            default: return 'text-xl';
        }
    };

    const handleSelect = (size: 'standard' | 'large' | 'extra-large') => {
        setData('font_size', size);
        
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const text = size === 'standard' ? 'Tamaño normal seleccionado' 
                       : size === 'large' ? 'Tamaño grande seleccionado. Recomendado.'
                       : 'Tamaño extra grande seleccionado.';
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('setup.accessibility'));
    };

    return (
        <div className="min-h-screen bg-gradient-landing flex flex-col font-sans text-slate-800 relative overflow-hidden">
            <Head title="Accesibilidad" />

            <div className="blob-1 -top-32 -left-32 opacity-40" />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Header Indicator */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                        Paso 1 de 2
                    </span>
                    <Type className="text-brand-500" size={20} />
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-6 py-6 gap-5 justify-center">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-hero mx-auto flex items-center justify-center shadow-glow-brand mb-3">
                            <Type size={28} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                            Tamaño del Texto
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium text-sm leading-relaxed max-w-[280px] mx-auto">
                            Elige un tamaño de letra que sea cómodo de leer para ti.
                        </p>
                    </div>

                    {/* Preview Area */}
                    <div className="glass-card rounded-3xl p-5 text-center min-h-[90px] flex items-center justify-center border border-brand-100 animate-fade-in-up-delay">
                        <p className={`font-bold transition-all duration-300 text-slate-800 ${getPreviewClass(data.font_size)}`}>
                            Así se leerán los textos en tu pantalla.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 animate-fade-in-up-delay-2">
                        {/* Standard Size */}
                        <button
                            type="button"
                            onClick={() => handleSelect('standard')}
                            className={`w-full py-4 px-6 rounded-2xl border-2 text-base font-bold flex items-center justify-between transition-all duration-200 ${
                                data.font_size === 'standard'
                                    ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-glow-brand'
                                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                            }`}
                        >
                            <span>Letra Normal</span>
                            {data.font_size === 'standard' && <CheckCircle2 className="text-brand-500" size={20} />}
                        </button>

                        {/* Large Size */}
                        <button
                            type="button"
                            onClick={() => handleSelect('large')}
                            className={`w-full py-5 px-6 rounded-2xl border-2 text-lg font-bold flex items-center justify-between transition-all duration-200 ${
                                data.font_size === 'large'
                                    ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-glow-brand scale-[1.02]'
                                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                            }`}
                        >
                            <span className="flex items-center gap-2">
                                Letra Grande
                                <span className="text-[10px] bg-gradient-brand text-white py-0.5 px-2 rounded-full font-bold shadow-xs">
                                    Recomendado
                                </span>
                            </span>
                            {data.font_size === 'large' && <CheckCircle2 className="text-brand-500" size={22} />}
                        </button>

                        {/* Extra Large Size */}
                        <button
                            type="button"
                            onClick={() => handleSelect('extra-large')}
                            className={`w-full py-6 px-6 rounded-2xl border-2 text-xl font-bold flex items-center justify-between transition-all duration-200 ${
                                data.font_size === 'extra-large'
                                    ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-glow-brand'
                                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                            }`}
                        >
                            <span>Letra Muy Grande</span>
                            {data.font_size === 'extra-large' && <CheckCircle2 className="text-brand-500" size={24} />}
                        </button>
                    </div>

                    {/* Next Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="btn-primary text-xl py-5 mt-2 animate-fade-in-up-delay-3"
                    >
                        Continuar
                    </button>
                </form>

                <div className="text-center px-6 pb-6">
                    <p className="text-xs text-slate-400 font-medium">
                        Podrás modificar el tamaño de la letra en cualquier momento.
                    </p>
                </div>
            </div>
        </div>
    );
}
