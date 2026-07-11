import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Brain, ArrowLeft, Delete } from 'lucide-react';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        pin: '',
    });

    const [focusedField, setFocusedField] = useState<'name' | 'pin'>('name');

    // Virtual Numeric Keyboard handler for PIN
    const handleNumPress = (num: string) => {
        if (data.pin.length < 4) {
            setData('pin', data.pin + num);
        }
    };

    const handleBackspace = () => {
        setData('pin', data.pin.slice(0, -1));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('pin'),
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Ingresar" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Back Button */}
                <div className="flex items-center justify-between">
                    <Link href={route('welcome')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <ArrowLeft size={24} />
                    </Link>
                    <span className="text-sm font-semibold text-slate-400">Paso 1 de 2</span>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-6 gap-6">
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            Ingresar
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium">
                            Escribe tu nombre y digita tu PIN de 4 números.
                        </p>
                    </div>

                    {/* Name Input */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="first_name" className="text-lg font-bold text-slate-700">
                            1. Tu Nombre:
                        </label>
                        <input
                            type="text"
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            onFocus={() => setFocusedField('name')}
                            className="w-full py-4 px-5 text-xl font-bold border-2 border-slate-200 rounded-2xl focus:border-sky-500 focus:outline-none transition-colors"
                            placeholder="Ej. Carmen"
                            autoComplete="off"
                            required
                        />
                        {errors.first_name && (
                            <span className="text-rose-500 text-sm font-bold mt-1">{errors.first_name}</span>
                        )}
                    </div>

                    {/* PIN Input */}
                    <div className="flex flex-col gap-2">
                        <label className="text-lg font-bold text-slate-700">
                            2. Tu PIN de 4 números:
                        </label>
                        
                        {/* PIN display boxes */}
                        <div className="flex justify-between gap-3 max-w-[280px] mx-auto w-full my-2">
                            {[0, 1, 2, 3].map((index) => (
                                <div
                                    key={index}
                                    className={`w-14 h-16 border-3 rounded-2xl flex items-center justify-center text-3xl font-black transition-all ${
                                        data.pin.length > index
                                            ? 'border-sky-500 bg-sky-50 text-sky-600'
                                            : 'border-slate-200 bg-slate-50 text-slate-300'
                                    }`}
                                >
                                    {data.pin.length > index ? '●' : ''}
                                </div>
                            ))}
                        </div>
                        {errors.pin && (
                            <span className="text-rose-500 text-sm font-bold text-center mt-1">{errors.pin}</span>
                        )}
                    </div>

                    {/* Virtual Numeric Pad (Only for PIN field) */}
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 flex flex-col gap-3 mt-2 shadow-inner">
                        <div className="grid grid-cols-3 gap-2">
                            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                                <button
                                    key={num}
                                    type="button"
                                    onClick={() => handleNumPress(num)}
                                    className="py-4 text-2xl font-black bg-white active:bg-sky-100 hover:bg-slate-50 text-slate-700 rounded-2xl shadow-sm border border-slate-150 transition-all active:scale-95"
                                >
                                    {num}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => setData('pin', '')}
                                className="py-4 text-lg font-bold bg-white active:bg-rose-100 text-rose-500 rounded-2xl shadow-sm border border-slate-150 transition-all active:scale-95"
                            >
                                Borrar todo
                            </button>
                            <button
                                type="button"
                                onClick={() => handleNumPress('0')}
                                className="py-4 text-2xl font-black bg-white active:bg-sky-100 text-slate-700 rounded-2xl shadow-sm border border-slate-150 transition-all active:scale-95"
                            >
                                0
                            </button>
                            <button
                                type="button"
                                onClick={handleBackspace}
                                className="py-4 font-bold bg-white active:bg-slate-200 text-slate-500 rounded-2xl shadow-sm border border-slate-150 flex items-center justify-center transition-all active:scale-95"
                            >
                                <Delete size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing || data.first_name.trim() === '' || data.pin.length < 4}
                        className="w-full py-5 px-6 mt-2 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-sky-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        <Brain size={24} />
                        Entrar a Mente Activa
                    </button>
                </form>

                {/* Footer Links */}
                <div className="flex flex-col gap-2 items-center text-center mt-4">
                    <Link href={route('register')} className="text-base font-bold text-sky-600 hover:underline">
                        ¿No tienes una cuenta? Regístrate aquí
                    </Link>
                    <Link href={route('recover-access')} className="text-sm font-semibold text-slate-500 hover:underline">
                        Olvidé mi PIN / Ayuda del Cuidador
                    </Link>
                </div>
            </div>
        </div>
    );
}
