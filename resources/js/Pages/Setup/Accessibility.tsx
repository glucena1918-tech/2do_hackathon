import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { Type } from 'lucide-react';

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
        
        // Speak selection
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
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Accesibilidad" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Header Indicator */}
                <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-400">Paso 1 de 2</span>
                    <Type className="text-sky-500" size={24} />
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-6 gap-6">
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            Tamaño del Texto
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium">
                            Elige un tamaño de letra que sea cómodo de leer para ti.
                        </p>
                    </div>

                    {/* Preview Area */}
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-5 text-center min-h-[90px] flex items-center justify-center">
                        <p className={`font-bold transition-all duration-200 ${getPreviewClass(data.font_size)}`}>
                            Así se leerán los textos en tu pantalla.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        {/* Standard Size */}
                        <button
                            type="button"
                            onClick={() => handleSelect('standard')}
                            className={`w-full py-4 px-6 rounded-2xl border-2 text-base font-bold flex items-center justify-between transition-all duration-150 ${
                                data.font_size === 'standard'
                                    ? 'border-sky-500 bg-sky-50 text-sky-600'
                                    : 'border-slate-250 bg-white hover:border-slate-350 text-slate-700'
                            }`}
                        >
                            <span>Letra Normal</span>
                            {data.font_size === 'standard' && <span className="text-sky-500 text-lg">✓</span>}
                        </button>

                        {/* Large Size */}
                        <button
                            type="button"
                            onClick={() => handleSelect('large')}
                            className={`w-full py-5 px-6 rounded-2xl border-3 text-lg font-bold flex items-center justify-between transition-all duration-150 ${
                                data.font_size === 'large'
                                    ? 'border-sky-500 bg-sky-50 text-sky-600 shadow-md shadow-sky-100/50'
                                    : 'border-slate-250 bg-white hover:border-slate-350 text-slate-700'
                            }`}
                        >
                            <span className="flex items-center gap-2">
                                Letra Grande
                                <span className="text-[11px] bg-sky-100 text-sky-700 py-0.5 px-2 rounded-full font-bold">
                                    Recomendado
                                </span>
                            </span>
                            {data.font_size === 'large' && <span className="text-sky-500 text-lg">✓</span>}
                        </button>

                        {/* Extra Large Size */}
                        <button
                            type="button"
                            onClick={() => handleSelect('extra-large')}
                            className={`w-full py-6 px-6 rounded-2xl border-2 text-xl font-bold flex items-center justify-between transition-all duration-150 ${
                                data.font_size === 'extra-large'
                                    ? 'border-sky-500 bg-sky-50 text-sky-600'
                                    : 'border-slate-250 bg-white hover:border-slate-350 text-slate-700'
                            }`}
                        >
                            <span>Letra Muy Grande</span>
                            {data.font_size === 'extra-large' && <span className="text-sky-500 text-lg">✓</span>}
                        </button>
                    </div>

                    {/* Next Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-5 px-6 mt-4 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-sky-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        Continuar
                    </button>
                </form>

                <div className="text-center">
                    <p className="text-xs text-slate-400">
                        Podrás modificar el tamaño de la letra en cualquier momento.
                    </p>
                </div>
            </div>
        </div>
    );
}
