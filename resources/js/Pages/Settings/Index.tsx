import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import ElderLayout from '../../Layouts/ElderLayout';
import LargeButton from '../../Components/LargeButton';
import { CheckCircle } from 'lucide-react';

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

            <form onSubmit={submit} className="flex flex-col gap-6 w-full py-2">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                        Configuración
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">
                        Ajusta la aplicación a tus preferencias de lectura y voz.
                    </p>
                </div>

                {/* Success Feedback Banner */}
                {flash?.status && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-semibold flex items-center gap-2.5 shadow-inner">
                        <CheckCircle size={18} className="text-emerald-500 shrink-0" />
                        <span>{flash.status}</span>
                    </div>
                )}

                <div className="flex flex-col gap-4">
                    {/* Font Size Preference */}
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">
                            Tamaño de la letra:
                        </span>
                        <div className="flex flex-col gap-2.5">
                            {[
                                { val: 'standard', label: 'Letra Normal (Mediana)' },
                                { val: 'large', label: 'Letra Grande (Ideal para lectura)' },
                                { val: 'extra-large', label: 'Letra Muy Grande (Máxima visibilidad)' }
                            ].map((sz) => (
                                <button
                                    key={sz.val}
                                    type="button"
                                    onClick={() => setData('font_size', sz.val)}
                                    className={`w-full py-4.5 px-5 rounded-2xl border-2 text-left font-bold transition-all flex items-center justify-between ${
                                        data.font_size === sz.val
                                            ? 'bg-sky-500 border-sky-600 text-white shadow-md font-black'
                                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                                    }`}
                                >
                                    <span style={{ fontSize: sz.val === 'standard' ? '16px' : sz.val === 'large' ? '20px' : '24px' }}>
                                        {sz.label}
                                    </span>
                                    {data.font_size === sz.val && <span>✓</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Voice support preference */}
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">
                            Voz de ayuda (Lector automático):
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setData('voice_enabled', true)}
                                className={`py-4 rounded-2xl text-lg font-bold border-2 transition-all ${
                                    data.voice_enabled === true
                                        ? 'bg-sky-500 border-sky-600 text-white shadow-md'
                                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-350'
                                }`}
                            >
                                Sí, leer en voz alta
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('voice_enabled', false)}
                                className={`py-4 rounded-2xl text-lg font-bold border-2 transition-all ${
                                    data.voice_enabled === false
                                        ? 'bg-sky-500 border-sky-600 text-white shadow-md'
                                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-350'
                                }`}
                            >
                                No, prefiero leer solo
                            </button>
                        </div>
                    </div>

                    {/* Speech Speed Preference */}
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">
                            Velocidad de la voz hablada:
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setData('speech_speed', 'slow')}
                                className={`py-4 rounded-2xl text-lg font-bold border-2 transition-all ${
                                    data.speech_speed === 'slow'
                                        ? 'bg-sky-500 border-sky-600 text-white shadow-md'
                                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-350'
                                }`}
                            >
                                Voz Pausada (Lenta)
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('speech_speed', 'medium')}
                                className={`py-4 rounded-2xl text-lg font-bold border-2 transition-all ${
                                    data.speech_speed === 'medium'
                                        ? 'bg-sky-500 border-sky-600 text-white shadow-md'
                                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-350'
                                }`}
                            >
                                Voz Normal
                            </button>
                        </div>
                    </div>
                </div>

                {/* Submit button */}
                <div className="mt-4">
                    <LargeButton
                        type="submit"
                        disabled={processing}
                        variant="success"
                    >
                        Guardar Ajustes
                    </LargeButton>
                </div>
            </form>
        </ElderLayout>
    );
}
