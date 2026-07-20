import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brand: {
                    50:  '#eef9ff',
                    100: '#d8f1ff',
                    200: '#b9e7ff',
                    300: '#89d9ff',
                    400: '#52c2ff',
                    500: '#2aa1fd',
                    600: '#1483f2',
                    700: '#0d6bdf',
                    800: '#1157b4',
                    900: '#144a8e',
                    950: '#112e56',
                },
                sage: {
                    50:  '#f3faf3',
                    100: '#e3f5e3',
                    200: '#c8eac9',
                    300: '#9dd9a0',
                    400: '#6bc16f',
                    500: '#47a54c',
                    600: '#36873b',
                    700: '#2d6b31',
                    800: '#28562b',
                    900: '#224726',
                    950: '#0e2712',
                },
                warm: {
                    50:  '#fff7ed',
                    100: '#ffeed4',
                    200: '#ffd9a9',
                    300: '#ffbe72',
                    400: '#ff9838',
                    500: '#fe7b11',
                    600: '#ef5f07',
                    700: '#c64608',
                    800: '#9d380f',
                    900: '#7e3010',
                    950: '#441506',
                },
                coral: {
                    50:  '#fff1f1',
                    100: '#ffe1e1',
                    200: '#ffc8c8',
                    300: '#ffa2a2',
                    400: '#ff6b6b',
                    500: '#f83b3b',
                    600: '#e51d1d',
                    700: '#c11414',
                    800: '#a01414',
                    900: '#841818',
                    950: '#480707',
                },
            },
            boxShadow: {
                'glow-brand': '0 0 20px -5px rgba(42, 161, 253, 0.4)',
                'glow-sage':  '0 0 20px -5px rgba(71, 165, 76, 0.35)',
                'glow-warm':  '0 0 20px -5px rgba(254, 123, 17, 0.35)',
                'glow-coral':  '0 0 20px -5px rgba(248, 59, 59, 0.3)',
                'soft-xl':    '0 20px 60px -15px rgba(0, 0, 0, 0.1)',
                'inner-soft': 'inset 0 2px 8px 0 rgba(0, 0, 0, 0.04)',
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'fade-in-up': 'fadeInUp 0.6s ease-out',
                'fade-in-up-delay': 'fadeInUp 0.6s ease-out 0.15s both',
                'fade-in-up-delay-2': 'fadeInUp 0.6s ease-out 0.3s both',
                'fade-in-up-delay-3': 'fadeInUp 0.6s ease-out 0.45s both',
                'slide-in-bottom': 'slideInBottom 0.4s ease-out',
                'pulse-gentle': 'pulseGentle 3s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
                'bounce-in': 'bounceIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                'scale-in': 'scaleIn 0.3s ease-out',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInBottom: {
                    '0%': { opacity: '0', transform: 'translateY(40px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                pulseGentle: {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.85', transform: 'scale(1.05)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                bounceIn: {
                    '0%': { opacity: '0', transform: 'scale(0.3)' },
                    '50%': { transform: 'scale(1.05)' },
                    '70%': { transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
            },
        },
    },

    plugins: [forms],
};
