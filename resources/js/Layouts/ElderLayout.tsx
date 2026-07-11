import React, { useEffect, useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { Home, Brain, BarChart3, Award, Settings, Volume2, VolumeX, Type, LogOut } from 'lucide-react';

interface User {
    id: number;
    first_name: string;
    nickname?: string;
    preferred_language: string;
    font_size: 'standard' | 'large' | 'extra-large';
    voice_enabled: boolean;
    speech_speed: 'slow' | 'medium';
    role: string;
}

interface PageProps {
    auth: {
        user: User;
    };
    [key: string]: any;
}

export default function ElderLayout({ children, speakOnLoad = '' }: { children: React.ReactNode; speakOnLoad?: string }) {
    const { auth } = usePage().props as any;
    const user = auth.user;
    
    // Accessibility states (local fallback in case user is guest or config is loading)
    const [fontSize, setFontSize] = useState<'standard' | 'large' | 'extra-large'>(user?.font_size || 'large');
    const [voiceEnabled, setVoiceEnabled] = useState<boolean>(user?.voice_enabled !== false);
    const [speechSpeed, setSpeechSpeed] = useState<'slow' | 'medium'>(user?.speech_speed || 'medium');

    // Sync settings from user object
    useEffect(() => {
        if (user) {
            setFontSize(user.font_size);
            setVoiceEnabled(user.voice_enabled);
            setSpeechSpeed(user.speech_speed);
        }
    }, [user]);

    // Handle Text-to-Speech
    const speakText = (text: string) => {
        if (!voiceEnabled || !window.speechSynthesis) return;
        window.speechSynthesis.cancel(); // Stop any current speech
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = user?.preferred_language === 'en' ? 'en-US' : 'es-ES';
        utterance.rate = speechSpeed === 'slow' ? 0.75 : 1.0;
        window.speechSynthesis.speak(utterance);
    };

    // Speak automatically on load if requested
    useEffect(() => {
        if (speakOnLoad) {
            speakText(speakOnLoad);
        }
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [speakOnLoad, voiceEnabled]);

    // Accessibility classes
    const getFontSizeClass = () => {
        switch (fontSize) {
            case 'standard': return 'text-base md:text-lg';
            case 'large': return 'text-lg md:text-xl';
            case 'extra-large': return 'text-xl md:text-2xl';
            default: return 'text-lg';
        }
    };

    const getHeadingSizeClass = () => {
        switch (fontSize) {
            case 'standard': return 'text-2xl md:text-3xl font-bold';
            case 'large': return 'text-3xl md:text-4xl font-extrabold';
            case 'extra-large': return 'text-4xl md:text-5xl font-black';
            default: return 'text-3xl font-bold';
        }
    };

    // Toggle Font Size locally and save in DB
    const toggleFontSize = () => {
        const sizes: ('standard' | 'large' | 'extra-large')[] = ['standard', 'large', 'extra-large'];
        const currentIndex = sizes.indexOf(fontSize);
        const nextIndex = (currentIndex + 1) % sizes.length;
        const nextSize = sizes[nextIndex];
        
        setFontSize(nextSize);
        if (user) {
            router.post(route('setup.accessibility'), { font_size: nextSize }, { preserveScroll: true });
        }
    };

    // Toggle Voice locally and save in DB
    const toggleVoice = () => {
        const nextVoice = !voiceEnabled;
        setVoiceEnabled(nextVoice);
        if (user) {
            router.post(route('setup.audio'), { 
                voice_enabled: nextVoice,
                speech_speed: speechSpeed
            }, { preserveScroll: true });
        }
    };

    const handleLogout = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <div className={`min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans ${getFontSizeClass()} selection:bg-sky-200`}>
            {/* Caregiver Simulation Banner */}
            {auth?.is_caregiver && (
                <div className="bg-emerald-600 text-white text-center py-2.5 px-4 text-xs font-bold tracking-wide flex justify-between items-center max-w-md mx-auto w-full shadow-md z-50">
                    <span>👀 Vista de Familiar/Cuidador</span>
                    <Link 
                        href={route('caregiver.dashboard')} 
                        className="underline hover:text-emerald-100 flex items-center gap-1 active:scale-95 transition-all text-right"
                    >
                        Volver al Portal
                    </Link>
                </div>
            )}

            {/* Top Accessibility Toolbar */}
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm px-4 py-3 flex justify-between items-center max-w-md mx-auto w-full">
                <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-sm shadow-sm shadow-sky-300">
                        🧠
                    </span>
                    <span className="font-semibold text-slate-700 tracking-tight text-base">Recuerdo Activo</span>
                </div>
                
                <div className="flex items-center gap-1.5">
                    {/* Speech Toggle Button */}
                    <button 
                        onClick={toggleVoice}
                        title={voiceEnabled ? "Desactivar voz de lectura" : "Activar voz de lectura"}
                        className={`p-2.5 rounded-full border transition-all duration-200 ${voiceEnabled ? 'bg-sky-50 border-sky-200 text-sky-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                        aria-label="Voz de lectura"
                    >
                        {voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                    </button>

                    {/* Font Size Toggle Button */}
                    <button 
                        onClick={toggleFontSize}
                        title="Cambiar tamaño de texto"
                        className="p-2.5 rounded-full border bg-slate-50 border-slate-200 text-slate-600 active:scale-95 transition-all duration-200"
                        aria-label="Tamaño del texto"
                    >
                        <Type size={20} />
                    </button>

                    {/* Exit / Logout Button */}
                    <form onSubmit={handleLogout} className="inline">
                        <button 
                            type="submit"
                            title="Salir de la aplicación"
                            className="p-2.5 rounded-full border bg-rose-50 border-rose-100 text-rose-500 hover:bg-rose-100 transition-all duration-200"
                            aria-label="Salir"
                        >
                            <LogOut size={20} />
                        </button>
                    </form>
                </div>
            </header>

            {/* Centered App Container (Mobile First) */}
            <main className="flex-1 w-full max-w-md mx-auto bg-white shadow-xl shadow-slate-100/50 pb-28 min-h-screen relative flex flex-col px-5 py-6">
                {children}
            </main>

            {/* Bottom 5-Button Navigation Bar */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-slate-100 py-2.5 px-4 shadow-lg max-w-md mx-auto z-40">
                <div className="flex justify-between items-center">
                    {/* Home Button */}
                    <Link 
                        href={route('home')} 
                        className={`flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition-all duration-200 ${route().current('home') ? 'text-sky-600 font-bold bg-sky-50/60' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Home size={22} className={route().current('home') ? 'scale-110' : ''} />
                        <span className="text-[11px] tracking-wide">Inicio</span>
                    </Link>

                    {/* Train Button */}
                    <Link 
                        href={route('training.session')} 
                        className={`flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition-all duration-200 ${route().current('training.*') ? 'text-emerald-600 font-bold bg-emerald-50/60' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Brain size={22} className={route().current('training.*') ? 'scale-110 text-emerald-500' : ''} />
                        <span className="text-[11px] tracking-wide">Entrenar</span>
                    </Link>

                    {/* Progress Button */}
                    <Link 
                        href={route('progress')} 
                        className={`flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition-all duration-200 ${route().current('progress') ? 'text-indigo-600 font-bold bg-indigo-50/60' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <BarChart3 size={22} className={route().current('progress') ? 'scale-110' : ''} />
                        <span className="text-[11px] tracking-wide">Progreso</span>
                    </Link>

                    {/* Achievements Button */}
                    <Link 
                        href={route('achievements')} 
                        className={`flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition-all duration-200 ${route().current('achievements') ? 'text-amber-600 font-bold bg-amber-50/60' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Award size={22} className={route().current('achievements') ? 'scale-110' : ''} />
                        <span className="text-[11px] tracking-wide">Logros</span>
                    </Link>

                    {/* Settings Button */}
                    <Link 
                        href={route('settings')} 
                        className={`flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition-all duration-200 ${route().current('settings') ? 'text-slate-700 font-bold bg-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Settings size={22} className={route().current('settings') ? 'scale-110' : ''} />
                        <span className="text-[11px] tracking-wide">Ajustes</span>
                    </Link>
                </div>
            </nav>
        </div>
    );
}
