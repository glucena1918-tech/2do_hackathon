import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Users, ArrowLeft, Mail, Lock, User, Calendar, Heart } from 'lucide-react';

export default function CaregiverRegister() {
    const { data, setData, post, processing, errors } = useForm({
        caregiver_name: '',
        caregiver_email: '',
        caregiver_password: '',
        relationship: '',
        first_name: '',
        nickname: '',
        birth_year: '',
        pin: '',
    });

    const currentYear = new Date().getFullYear();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('caregiver.register'));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Registro Cuidador" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Back Button */}
                <div className="flex items-center justify-between">
                    <Link href={route('welcome')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <ArrowLeft size={24} />
                    </Link>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-4 gap-5">
                    <div className="text-center">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-sm">
                            <Users size={28} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-3">
                            Registro de Cuidador
                        </h1>
                        <p className="text-slate-500 mt-0.5 text-sm">
                            Crea tu cuenta de cuidador y configura el perfil del adulto mayor.
                        </p>
                    </div>

                    {/* Section 1: Caregiver Details */}
                    <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 flex flex-col gap-3">
                        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            1. Datos del Cuidador / Familiar
                        </h2>

                        {/* Caregiver Name */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.caregiver_name}
                                onChange={(e) => setData('caregiver_name', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Tu nombre y apellido"
                                required
                            />
                            {errors.caregiver_name && <span className="text-rose-500 text-xs font-bold">{errors.caregiver_name}</span>}
                        </div>

                        {/* Caregiver Email */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="email"
                                value={data.caregiver_email}
                                onChange={(e) => setData('caregiver_email', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Tu correo electrónico"
                                required
                            />
                            {errors.caregiver_email && <span className="text-rose-500 text-xs font-bold">{errors.caregiver_email}</span>}
                        </div>

                        {/* Caregiver Password */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="password"
                                value={data.caregiver_password}
                                onChange={(e) => setData('caregiver_password', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Crea tu contraseña"
                                required
                            />
                            {errors.caregiver_password && <span className="text-rose-500 text-xs font-bold">{errors.caregiver_password}</span>}
                        </div>

                        {/* Relationship */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.relationship}
                                onChange={(e) => setData('relationship', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Relación (ej. Hijo, Hija, Nieto, Cuidador)"
                                required
                            />
                            {errors.relationship && <span className="text-rose-500 text-xs font-bold">{errors.relationship}</span>}
                        </div>
                    </div>

                    {/* Section 2: Elder User Details */}
                    <div className="border border-slate-100 rounded-2xl p-4 bg-sky-50/30 flex flex-col gap-3">
                        <h2 className="text-xs font-bold text-sky-500 uppercase tracking-wider">
                            2. Datos del Adulto Mayor
                        </h2>

                        {/* Elder Name */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.first_name}
                                onChange={(e) => setData('first_name', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Primer nombre del adulto mayor"
                                required
                            />
                            {errors.first_name && <span className="text-rose-500 text-xs font-bold">{errors.first_name}</span>}
                        </div>

                        {/* Elder Nickname */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.nickname}
                                onChange={(e) => setData('nickname', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Apodo (opcional - ej. Carmencita)"
                            />
                            {errors.nickname && <span className="text-rose-500 text-xs font-bold">{errors.nickname}</span>}
                        </div>

                        {/* Elder Birth Year */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="number"
                                value={data.birth_year}
                                onChange={(e) => setData('birth_year', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none"
                                placeholder="Año de nacimiento (ej. 1952)"
                                min="1900"
                                max={currentYear}
                                required
                            />
                            {errors.birth_year && <span className="text-rose-500 text-xs font-bold">{errors.birth_year}</span>}
                        </div>

                        {/* Elder PIN */}
                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.pin}
                                onChange={(e) => setData('pin', e.target.value)}
                                className="w-full py-2.5 px-3.5 text-sm border border-slate-250 bg-white rounded-xl focus:border-indigo-500 focus:outline-none text-center font-bold tracking-[0.25em]"
                                placeholder="Crea su PIN de 4 números"
                                maxLength={4}
                                pattern="[0-9]*"
                                required
                            />
                            {errors.pin && <span className="text-rose-500 text-xs font-bold">{errors.pin}</span>}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl text-base font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-100 transition-all duration-200 active:scale-[0.98]"
                    >
                        Crear Cuentas y Comenzar
                    </button>
                </form>

                {/* Footer Links */}
                <div className="text-center mt-2 border-t border-slate-100 pt-3">
                    <Link href={route('caregiver.login')} className="text-sm font-bold text-indigo-600 hover:underline">
                        ¿Ya tienes una cuenta de cuidador? Inicia sesión aquí
                    </Link>
                </div>
            </div>
        </div>
    );
}
