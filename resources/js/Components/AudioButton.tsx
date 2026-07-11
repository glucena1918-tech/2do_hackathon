import React, { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { Volume2, VolumeX } from 'lucide-react';

interface User {
    id: number;
    preferred_language: string;
    voice_enabled: boolean;
    speech_speed: 'slow' | 'medium';
}

interface PageProps {
    auth: {
        user: User;
    };
}

export default function AudioButton({ textToSpeak }: { textToSpeak: string }) {
    const { auth } = usePage().props as any;
    const user = auth.user;
    const [speaking, setSpeaking] = useState(false);

    const speak = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!window.speechSynthesis) return;

        // If voice is disabled globally by the user, we respect that unless they explicitly click this button
        // Since they clicked it, we override and read it out anyway!
        window.speechSynthesis.cancel();

        if (speaking) {
            setSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = user?.preferred_language === 'en' ? 'en-US' : 'es-ES';
        utterance.rate = user?.speech_speed === 'slow' ? 0.75 : 1.0;

        utterance.onstart = () => setSpeaking(true);
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);

        window.speechSynthesis.speak(utterance);
    };

    return (
        <button
            onClick={speak}
            title="Escuchar instrucciones"
            className={`p-2.5 rounded-full border transition-all duration-200 active:scale-95 flex items-center justify-center shrink-0 ${
                speaking 
                    ? 'bg-sky-500 border-sky-600 text-white animate-pulse' 
                    : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700 hover:border-slate-350'
            }`}
            aria-label="Escuchar instrucciones en voz alta"
        >
            <Volume2 size={18} className={speaking ? 'scale-110' : ''} />
        </button>
    );
}
