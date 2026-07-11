import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        first_name: '',
        nickname: '',
        birth_year: '',
    });

    const currentYear = new Date().getFullYear();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Registrarse" />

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
                            Crear Cuenta
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium">
                            Comencemos con tus datos básicos para personalizar tu experiencia.
                        </p>
                    </div>

                    {/* First Name Input */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="first_name" className="text-lg font-bold text-slate-700">
                            1. Tu primer nombre:
                        </label>
                        <input
                            type="text"
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            className="w-full py-4 px-5 text-xl font-bold border-2 border-slate-200 rounded-2xl focus:border-sky-500 focus:outline-none transition-colors"
                            placeholder="Ej. Carmen"
                            autoComplete="off"
                            required
                        />
                        {errors.first_name && (
                            <span className="text-rose-500 text-sm font-bold mt-1">{errors.first_name}</span>
                        )}
                    </div>

                    {/* Nickname Input (Optional) */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="nickname" className="text-lg font-bold text-slate-700">
                            2. Apodo o cómo te gusta que te llamen (opcional):
                        </label>
                        <input
                            type="text"
                            id="nickname"
                            name="nickname"
                            value={data.nickname}
                            onChange={(e) => setData('nickname', e.target.value)}
                            className="w-full py-4 px-5 text-xl font-bold border-2 border-slate-200 rounded-2xl focus:border-sky-500 focus:outline-none transition-colors"
                            placeholder="Ej. Carmencita"
                            autoComplete="off"
                        />
                        {errors.nickname && (
                            <span className="text-rose-500 text-sm font-bold mt-1">{errors.nickname}</span>
                        )}
                    </div>

                    {/* Birth Year Input */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="birth_year" className="text-lg font-bold text-slate-700">
                            3. Año en que naciste (ej. 1955):
                        </label>
                        <input
                            type="number"
                            id="birth_year"
                            name="birth_year"
                            value={data.birth_year}
                            onChange={(e) => setData('birth_year', e.target.value)}
                            className="w-full py-4 px-5 text-xl font-bold border-2 border-slate-200 rounded-2xl focus:border-sky-500 focus:outline-none transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            placeholder="Ej. 1955"
                            min="1900"
                            max={currentYear}
                            required
                        />
                        {errors.birth_year && (
                            <span className="text-rose-500 text-sm font-bold mt-1">{errors.birth_year}</span>
                        )}
                    </div>

                    {/* Next Button */}
                    <button
                        type="submit"
                        disabled={processing || data.first_name.trim() === '' || data.birth_year === ''}
                        className="w-full py-5 px-6 mt-4 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-3xl text-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-sky-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        Siguiente paso
                        <ArrowRight size={24} />
                    </button>
                </form>

                {/* Footer Links */}
                <div className="text-center mt-4">
                    <Link href={route('login')} className="text-base font-bold text-sky-600 hover:underline">
                        ¿Ya tienes una cuenta? Inicia sesión aquí
                    </Link>
                </div>
            </div>
        </div>
    );
}
