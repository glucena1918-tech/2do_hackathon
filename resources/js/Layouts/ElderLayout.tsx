import React, { useEffect, useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { Home, Brain, BarChart3, Award, Settings, Volume2, VolumeX, Type, LogOut, ArrowLeft } from 'lucide-react';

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
    
    const [fontSize, setFontSize] = useState<'standard' | 'large' | 'extra-large'>(user?.font_size || 'large');
    const [voiceEnabled, setVoiceEnabled] = useState<boolean>(user?.voice_enabled !== false);
    const [speechSpeed, setSpeechSpeed] = useState<'slow' | 'medium'>(user?.speech_speed || 'medium');

    useEffect(() => {
        if (user) {
            setFontSize(user.font_size);
            setVoiceEnabled(user.voice_enabled);
            setSpeechSpeed(user.speech_speed);
        }
    }, [user]);

    const speakText = (text: string) => {
        if (!voiceEnabled || !window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = user?.preferred_language === 'en' ? 'en-US' : 'es-ES';
        utterance.rate = speechSpeed === 'slow' ? 0.75 : 1.0;
        window.speechSynthesis.speak(utterance);
    };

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

    const getFontSizeClass = () => {
        switch (fontSize) {
            case 'standard': return 'text-base md:text-lg';
            case 'large': return 'text-lg md:text-xl';
            case 'extra-large': return 'text-xl md:text-2xl';
            default: return 'text-lg';
        }
    };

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

    const handleGoBack = () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            router.visit(route('home'));
        }
    };

    const isHomePage = window.location.pathname === '/home';

    // Navigation items with proper route checking
    const navItems = [
        { href: 'home', icon: Home, label: 'Inicio', color: 'brand' },
        { href: 'training.session', icon: Brain, label: 'Entrenar', color: 'sage' },
        { href: 'progress', icon: BarChart3, label: 'Progreso', color: 'indigo' },
        { href: 'achievements', icon: Award, label: 'Logros', color: 'warm' },
        { href: 'settings', icon: Settings, label: 'Ajustes', color: 'slate' },
    ];

    const isActive = (routeName: string) => {
        try {
            const currentUrl = window.location.pathname;
            const targetUrl = route(routeName);
            const targetPath = new URL(targetUrl).pathname;
            if (routeName.includes('.')) {
                const prefix = '/' + routeName.split('.')[0];
                return currentUrl === targetPath || currentUrl.startsWith(prefix);
            }
            return currentUrl === targetPath;
        } catch {
            return false;
        }
    };

    const getActiveColorClasses = (color: string, active: boolean) => {
        if (!active) return 'text-slate-400 hover:text-slate-500';
        switch (color) {
            case 'brand': return 'text-brand-600 bg-brand-50';
            case 'sage': return 'text-sage-600 bg-sage-50';
            case 'indigo': return 'text-indigo-600 bg-indigo-50';
            case 'warm': return 'text-warm-600 bg-warm-50';
            case 'slate': return 'text-slate-700 bg-slate-100';
            default: return 'text-brand-600 bg-brand-50';
        }
    };

    return (
        <div className={`min-h-screen bg-slate-50/80 text-slate-800 flex flex-col font-sans ${getFontSizeClass()}`}>
            {/* Caregiver Simulation Banner */}
            {auth?.is_caregiver && (
                <div className="bg-gradient-sage text-white text-center py-2.5 px-4 text-xs font-bold tracking-wide flex justify-between items-center app-shell shadow-md z-50">
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
                        Vista de Familiar/Cuidador
                    </span>
                    <Link 
                        href={route('caregiver.dashboard')} 
                        className="underline hover:text-white/80 transition-colors"
                    >
                        Volver al Portal
                    </Link>
                </div>
            )}

            {/* Top Accessibility Toolbar */}
            <header className="sticky top-0 z-40 glass-card border-b border-white/30 shadow-sm px-4 py-2.5 flex justify-between items-center app-shell">
                <div className="flex items-center gap-2">
                    {/* UNIVERSAL BACK BUTTON */}
                    {!isHomePage && (
                        <button
                            onClick={handleGoBack}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition-all active:scale-95 border border-slate-200"
                            title="Volver atrás"
                            aria-label="Volver atrás"
                        >
                            <ArrowLeft size={18} />
                            <span>Atrás</span>
                        </button>
                    )}

                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-hero flex items-center justify-center shadow-sm">
                            <Brain size={16} className="text-white" />
                        </div>
                        <span className="font-bold text-slate-800 tracking-tight text-sm hidden sm:inline">
                            Recuerdo <span className="text-gradient-brand">Activo</span>
                        </span>
                    </div>
                </div>
                
                <div className="flex items-center gap-1">
                    {/* Speech Toggle */}
                    <button 
                        onClick={toggleVoice}
                        title={voiceEnabled ? "Desactivar voz" : "Activar voz"}
                        className={`p-2 rounded-xl border transition-all duration-200 ${
                            voiceEnabled 
                                ? 'bg-brand-50 border-brand-200 text-brand-600 shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-400'
                        }`}
                    >
                        {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    </button>

                    {/* Font Size Toggle */}
                    <button 
                        onClick={toggleFontSize}
                        title="Cambiar tamaño de texto"
                        className="p-2 rounded-xl border bg-white border-slate-200 text-slate-500 active:scale-95 transition-all duration-200 hover:bg-slate-50"
                    >
                        <Type size={18} />
                    </button>

                    {/* Logout */}
                    <form onSubmit={handleLogout} className="inline">
                        <button 
                            type="submit"
                            title="Salir"
                            className="p-2 rounded-xl border bg-coral-50 border-coral-100 text-coral-500 hover:bg-coral-100 transition-all duration-200"
                        >
                            <LogOut size={18} />
                        </button>
                    </form>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 w-full app-shell bg-white shadow-soft-xl pb-24 min-h-screen relative flex flex-col px-5 py-6">
                {children}
            </main>

            {/* Bottom Navigation Bar */}
            <nav className="fixed bottom-0 left-0 right-0 z-40 glass-card border-t border-white/40 shadow-lg app-shell">
                <div className="flex justify-between items-center px-2 py-2">
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        const Icon = item.icon;
                        let targetUrl: string;
                        try {
                            targetUrl = route(item.href);
                        } catch {
                            targetUrl = '/';
                        }
                        return (
                            <a
                                key={item.href}
                                href={targetUrl}
                                className={`flex flex-col items-center gap-0.5 flex-1 py-2 rounded-2xl transition-all duration-300 ${getActiveColorClasses(item.color, active)}`}
                            >
                                <Icon 
                                    size={22} 
                                    className={`transition-transform duration-300 ${active ? 'scale-110' : ''}`}
                                    strokeWidth={active ? 2.5 : 2}
                                />
                                <span className={`text-[10px] tracking-wide ${active ? 'font-bold' : 'font-medium'}`}>
                                    {item.label}
                                </span>
                                {active && (
                                    <div className="w-1 h-1 rounded-full bg-current mt-0.5 animate-bounce-in" />
                                )}
                            </a>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
