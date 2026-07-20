import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import LargeButton from '../../Components/LargeButton';
import { CheckCircle, Type, Volume2, VolumeX, Save, Check } from 'lucide-react';

interface Settings {
    preferred_language: string;
    font_size: string;
    voice_enabled: boolean;
    speech_speed: string;
}

interface PageProps {
    settings: Settings;
    flash?: {
        status?: string;
    };
    [key: string]: any;
}

export default function Index({ settings }: { settings: Settings }) {
    const { flash } = usePage<any>().props;
    const { data, setData, post, processing } = useForm({
        preferred_language: settings.preferred_language,
        font_size: settings.font_size,
        voice_enabled: settings.voice_enabled,
        speech_speed: settings.speech_speed,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('settings'));
    };

    const speakOnLoad = "Aquí puedes cambiar los ajustes de tamaño de letra y lector de voz a tu gusto. Recuerda guardar los cambios al terminar.";

    return (
        <ElderLayout speakOnLoad={speakOnLoad}>
            <Head title="Ajustes de Accesibilidad" />

            <form onSubmit={submit} className="flex flex-col gap-6 w-full py-2 animate-fade-in">
                <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-hero text-white flex items-center justify-center mx-auto shadow-glow-brand mb-3 animate-bounce-in">
                        <Type size={32} />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                        Configuración
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Ajusta la aplicación a tu gusto para leer y escuchar mejor.
                    </p>
                </div>

                {/* Success Feedback Banner */}
                {flash?.status && (
                    <div className="p-4 rounded-2xl bg-sage-50 border border-sage-100 text-sage-700 text-sm font-semibold flex items-center gap-2.5 shadow-inner animate-bounce-in">
                        <CheckCircle size={18} className="text-sage-500 shrink-0" />
                        <span>{flash.status}</span>
                    </div>
                )}

                <div className="flex flex-col gap-5">
                    {/* Font Size Preference */}
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">
                            Tamaño de la letra:
                        </span>
                        <div className="flex flex-col gap-2.5">
                            {[
                                { val: 'standard', label: 'Letra Normal (Mediana)', style: 'text-base font-bold' },
                                { val: 'large', label: 'Letra Grande (Recomendada)', style: 'text-xl font-bold' },
                                { val: 'extra-large', label: 'Letra Muy Grande', style: 'text-2xl font-black' }
                            ].map((sz) => {
                                const isSelected = data.font_size === sz.val;
                                return (
                                    <button
                                        key={sz.val}
                                        type="button"
                                        onClick={() => setData('font_size', sz.val)}
                                        className={`w-full py-4.5 px-5 rounded-2xl border-2 text-left transition-all duration-200 flex items-center justify-between active:scale-[0.99] ${
                                            isSelected
                                                ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand font-black'
                                                : 'bg-white border-slate-200 text-slate-700 hover:border-brand-200'
                                        }`}
                                    >
                                        <span className={sz.style}>
                                            {sz.label}
                                        </span>
                                        {isSelected && (
                                            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                                                <Check size={14} className="stroke-[3]" />
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Voice support preference */}
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">
                            Voz de ayuda (Lector automático):
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setData('voice_enabled', true)}
                                className={`py-4 px-3 rounded-2xl text-base font-bold border-2 transition-all duration-200 flex flex-col items-center gap-1.5 active:scale-[0.98] ${
                                    data.voice_enabled === true
                                        ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'
                                }`}
                            >
                                <Volume2 size={22} />
                                <span>Sí, leer en voz alta</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('voice_enabled', false)}
                                className={`py-4 px-3 rounded-2xl text-base font-bold border-2 transition-all duration-200 flex flex-col items-center gap-1.5 active:scale-[0.98] ${
                                    data.voice_enabled === false
                                        ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'
                                }`}
                            >
                                <VolumeX size={22} />
                                <span>No, leeré yo mismo</span>
                            </button>
                        </div>
                    </div>

                    {/* Speech Speed Preference */}
                    {data.voice_enabled && (
                        <div className="flex flex-col gap-2 animate-slide-in-bottom">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">
                                Velocidad de la voz hablada:
                            </span>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setData('speech_speed', 'slow')}
                                    className={`py-4 px-3 rounded-2xl text-base font-bold border-2 transition-all duration-200 active:scale-[0.98] ${
                                        data.speech_speed === 'slow'
                                            ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand'
                                            : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'
                                    }`}
                                >
                                    Voz Pausada (Lenta)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setData('speech_speed', 'medium')}
                                    className={`py-4 px-3 rounded-2xl text-base font-bold border-2 transition-all duration-200 active:scale-[0.98] ${
                                        data.speech_speed === 'medium'
                                            ? 'bg-gradient-brand border-brand-600 text-white shadow-glow-brand'
                                            : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'
                                    }`}
                                >
                                    Voz Normal
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Submit button */}
                <div className="mt-4">
                    <LargeButton
                        type="submit"
                        disabled={processing}
                        variant="sage"
                    >
                        <Save size={20} />
                        Guardar Ajustes
                    </LargeButton>
                </div>
            </form>
        </ElderLayout>
    );
}
