import { Head, useForm, router, Link } from '@inertiajs/react';
import { Users, Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function CaregiverSetup() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        relationship: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('setup.caregiver'));
    };

    const handleSkip = () => {
        router.post(route('setup.caregiver'), { skip: true });
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-sky-200">
            <Head title="Registrar Cuidador" />

            <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-xl shadow-slate-100 flex flex-col px-5 py-8 justify-between">
                
                {/* Header Indicator */}
                <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-400">Paso Opcional</span>
                    <Users className="text-sky-500" size={24} />
                </div>

                {/* Form Content */}
                <form onSubmit={submit} className="flex-1 flex flex-col justify-center my-4 gap-5">
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            Vincular Cuidador
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium text-sm">
                            Vincular a un familiar o cuidador es opcional. Les permitirá ver tus avances semanales y ayudarte a recuperar tu cuenta si olvidas el PIN.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        {/* Caregiver Name */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="name" className="text-sm font-bold text-slate-700">
                                Nombre completo del cuidador:
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full py-3 px-4 text-base border border-slate-200 rounded-xl focus:border-sky-500 focus:outline-none"
                                placeholder="Ej. Juan Pérez"
                                required
                            />
                            {errors.name && <span className="text-rose-500 text-xs font-bold">{errors.name}</span>}
                        </div>

                        {/* Caregiver Email */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="email" className="text-sm font-bold text-slate-700">
                                Correo electrónico de tu cuidador:
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full py-3 px-4 text-base border border-slate-200 rounded-xl focus:border-sky-500 focus:outline-none"
                                placeholder="cuidador@correo.com"
                                required
                            />
                            {errors.email && <span className="text-rose-500 text-xs font-bold">{errors.email}</span>}
                        </div>

                        {/* Caregiver Password */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="password" className="text-sm font-bold text-slate-700">
                                Contraseña del cuidador (para ingresar a su portal):
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full py-3 px-4 text-base border border-slate-200 rounded-xl focus:border-sky-500 focus:outline-none"
                                placeholder="Crea una contraseña segura"
                                required
                            />
                            {errors.password && <span className="text-rose-500 text-xs font-bold">{errors.password}</span>}
                        </div>

                        {/* Relationship */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="relationship" className="text-sm font-bold text-slate-700">
                                Relación contigo:
                            </label>
                            <input
                                type="text"
                                id="relationship"
                                value={data.relationship}
                                onChange={(e) => setData('relationship', e.target.value)}
                                className="w-full py-3 px-4 text-base border border-slate-200 rounded-xl focus:border-sky-500 focus:outline-none"
                                placeholder="Ej. Hijo, Hija, Nieto, Cuidador"
                            />
                            {errors.relationship && <span className="text-rose-500 text-xs font-bold">{errors.relationship}</span>}
                        </div>
                    </div>

                    {/* Navigation Buttons (Atrás / Vincular y Terminar) */}
                    <div className="flex gap-4 mt-2">
                        <Link 
                            href={route('setup.audio')} 
                            className="w-1/3 py-4.5 px-6 border-2 border-slate-200 text-slate-600 hover:bg-slate-50 text-lg font-bold rounded-2xl flex items-center justify-center active:scale-95 transition-all text-center"
                        >
                            Atrás
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 py-4.5 px-6 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl text-lg font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-100 transition-all duration-200 active:scale-[0.98]"
                        >
                            Vincular y Terminar
                        </button>
                    </div>
                </form>

                {/* Skip Button */}
                <div className="flex flex-col gap-2 items-center text-center mt-3 border-t border-slate-100 pt-3">
                    <button
                        type="button"
                        onClick={handleSkip}
                        className="text-base font-bold text-slate-500 hover:text-slate-700 flex items-center gap-1.5 active:scale-95 transition-all"
                    >
                        Omitir este paso por ahora
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
