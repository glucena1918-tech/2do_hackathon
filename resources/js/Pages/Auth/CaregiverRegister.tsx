import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Users, ArrowLeft, Mail, Lock, User, Calendar, Heart, ShieldCheck, KeyRound, Loader2 } from 'lucide-react';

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
        <div className="min-h-screen flex flex-col font-sans text-slate-800 relative overflow-hidden"
             style={{ background: 'linear-gradient(160deg, #eef2ff 0%, #e0e7ff 30%, #f0fdf4 70%, #fefce8 100%)' }}>
            <Head title="Registro Cuidador" />

            <div className="blob-1 -top-20 -left-20 opacity-30" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />

            <div className="flex-1 app-shell flex flex-col relative z-10">
                {/* Glass header */}
                <div className="glass-card px-4 py-3 flex items-center justify-between sticky top-0 z-20 border-b border-white/30">
                    <Link href={route('welcome')} className="p-2 hover:bg-white/50 rounded-xl text-slate-500 transition-colors">
                        <ArrowLeft size={22} />
                    </Link>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                        <ShieldCheck size={12} />
                        Registro Cuidador
                    </div>
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col px-5 py-6 gap-5">
                    <div className="text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-indigo mx-auto flex items-center justify-center shadow-lg shadow-indigo-200/50 mb-3">
                            <Users size={28} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                            Registro de Cuidador
                        </h1>
                        <p className="text-slate-500 mt-1 text-xs font-medium max-w-[280px] mx-auto leading-relaxed">
                            Crea tu cuenta de cuidador y configura el perfil del adulto mayor.
                        </p>
                    </div>

                    {/* Section 1: Caregiver Details */}
                    <div className="glass-card rounded-3xl p-4 border border-indigo-100 flex flex-col gap-3 animate-fade-in-up-delay">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest flex items-center gap-1.5">
                            <User size={12} />
                            1. Datos del Cuidador / Familiar
                        </span>

                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.caregiver_name}
                                onChange={(e) => setData('caregiver_name', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Tu nombre y apellido"
                                required
                            />
                            {errors.caregiver_name && <span className="text-coral-500 text-xs font-bold">{errors.caregiver_name}</span>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <input
                                type="email"
                                value={data.caregiver_email}
                                onChange={(e) => setData('caregiver_email', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Tu correo electrónico"
                                required
                            />
                            {errors.caregiver_email && <span className="text-coral-500 text-xs font-bold">{errors.caregiver_email}</span>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <input
                                type="password"
                                value={data.caregiver_password}
                                onChange={(e) => setData('caregiver_password', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Crea tu contraseña"
                                required
                            />
                            {errors.caregiver_password && <span className="text-coral-500 text-xs font-bold">{errors.caregiver_password}</span>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.relationship}
                                onChange={(e) => setData('relationship', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Relación (ej. Hijo, Hija, Nieto, Cuidador)"
                                required
                            />
                            {errors.relationship && <span className="text-coral-500 text-xs font-bold">{errors.relationship}</span>}
                        </div>
                    </div>

                    {/* Section 2: Elder User Details */}
                    <div className="glass-card rounded-3xl p-4 border border-brand-100 flex flex-col gap-3 animate-fade-in-up-delay-2">
                        <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest flex items-center gap-1.5">
                            <Heart size={12} />
                            2. Datos del Adulto Mayor
                        </span>

                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.first_name}
                                onChange={(e) => setData('first_name', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Primer nombre del adulto mayor"
                                required
                            />
                            {errors.first_name && <span className="text-coral-500 text-xs font-bold">{errors.first_name}</span>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.nickname}
                                onChange={(e) => setData('nickname', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Apodo (opcional - ej. Carmencita)"
                            />
                            {errors.nickname && <span className="text-coral-500 text-xs font-bold">{errors.nickname}</span>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <input
                                type="number"
                                value={data.birth_year}
                                onChange={(e) => setData('birth_year', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm"
                                placeholder="Año de nacimiento (ej. 1952)"
                                min="1900"
                                max={currentYear}
                                required
                            />
                            {errors.birth_year && <span className="text-coral-500 text-xs font-bold">{errors.birth_year}</span>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <input
                                type="text"
                                value={data.pin}
                                onChange={(e) => setData('pin', e.target.value)}
                                className="input-premium py-2.5 px-3.5 text-sm text-center font-bold tracking-[0.25em]"
                                placeholder="Crea su PIN de 4 números"
                                maxLength={4}
                                pattern="[0-9]*"
                                required
                            />
                            {errors.pin && <span className="text-coral-500 text-xs font-bold">{errors.pin}</span>}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-4 px-6 bg-gradient-indigo text-white rounded-2xl text-base font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-200/50 hover:shadow-xl transition-all duration-300 active:scale-[0.97] disabled:opacity-50 animate-fade-in-up-delay-3"
                    >
                        {processing ? (
                            <Loader2 size={20} className="animate-spin" />
                        ) : (
                            <ShieldCheck size={20} />
                        )}
                        {processing ? 'Creando Cuentas...' : 'Crear Cuentas y Comenzar'}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="text-center px-6 pb-6 border-t border-slate-200/60 pt-3">
                    <Link href={route('caregiver.login')} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                        ¿Ya tienes una cuenta de cuidador? Inicia sesión aquí
                    </Link>
                </div>
            </div>
        </div>
    );
}
