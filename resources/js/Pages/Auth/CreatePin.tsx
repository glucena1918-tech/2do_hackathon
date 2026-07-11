import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Brain, ArrowLeft, Delete } from 'lucide-react';

export default function CreatePin() {
    const { data, setData, post, processing, errors } = useForm({
        pin: '',
    });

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
        post(route('register.pin'));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Crear PIN" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Back Button */}
                <div className="flex items-center justify-between">
                    <Link href={route('register')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <ArrowLeft size={24} />
                    </Link>
                    <span className="text-sm font-semibold text-slate-400">Paso 2 de 2</span>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-6 gap-6">
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            Elige tu PIN
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium">
                            Elige 4 números fáciles de recordar. Los usarás para entrar cada día.
                        </p>
                    </div>

                    {/* PIN Input Display */}
                    <div className="flex flex-col gap-2">
                        {/* PIN display boxes */}
                        <div className="flex justify-between gap-3 max-w-[280px] mx-auto w-full my-4">
                            {[0, 1, 2, 3].map((index) => (
                                <div
                                    key={index}
                                    className={`w-14 h-16 border-3 rounded-2xl flex items-center justify-center text-3xl font-black transition-all ${
                                        data.pin.length > index
                                            ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                                            : 'border-slate-200 bg-slate-50 text-slate-300'
                                    }`}
                                >
                                    {data.pin.length > index ? data.pin[index] : ''}
                                </div>
                            ))}
                        </div>
                        {errors.pin && (
                            <span className="text-rose-500 text-sm font-bold text-center mt-1">{errors.pin}</span>
                        )}
                    </div>

                    {/* Virtual Numeric Pad */}
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 flex flex-col gap-3 shadow-inner">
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
                        disabled={processing || data.pin.length < 4}
                        className="w-full py-5 px-6 mt-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-emerald-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        <Brain size={24} />
                        Crear PIN y Comenzar
                    </button>
                </form>

                <div className="text-center mt-2">
                    <p className="text-xs text-slate-400">
                        El cuidador o familiar podrá recuperar tu cuenta si olvidas este PIN.
                    </p>
                </div>
            </div>
        </div>
    );
}
