import type { Config } from 'tailwindcss'

const config = {
    darkMode: ['selector'],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
    ],
    future: {
        hoverOnlyWhenSupported: true,
    },
    prefix: '',
    theme: {
        fontFamily: {
            sans: ['DM Sans', 'sans-serif'],
            yakanEnNum: ['var(--YekanEnNum)'],
            yakan: ['var(--Yekan)'],
            vazir: ['var(--Vazirmatn)'],

            mono: [
                'Monaco',
                'ui-monospace',
                'SFMono-Regular',
                'Menlo',
                'Consolas',
                'Liberation Mono',
                'Courier New',
                'monospace',
            ],
        },
        container: {
            center: true,
            padding: '2rem',
            screens: {
                sm: '50rem',
                '2xl': '1400px',
            },
        },
        extend: {
            boxShadow: {
                xs: '0px 1px 2px 0px rgba(16, 24, 40, 0.05)',
                sm: '0px 4px 40px 0px rgba(0, 0, 0, 0.10)',
                'xs-dark': '0px 4px 8px 0px rgba(0, 0, 0, 0.25)',
                'sm-light': '0px 4px 30px 0px rgba(0, 0, 0, 0.1)',
                'lg-dark': '0px 8px 40px 0px rgba(16, 24, 40, 0.2)',
                'lg-medium': '0px 8px 40px 0px rgba(16, 24, 40, 0.1)',
                'lg-light': '0px 4px 40px 0px rgba(0, 0, 0, 0.1)',
            },

            colors: {
                primary: {
                    '50': '#EBF3FF',
                    '100': '#DBE8FF',
                    '200': '#BED3FF',
                    '300': '#97B5FF',
                    '400': '#6E8AFF',
                    '500': '#4c61FF',
                    '600': '#3C44FF',
                    '700': '#2024E2',
                    '800': '#1D23B6',
                    '900': '#20278F',
                    '950': '#131553',
                },
                info: {
                    50: '#EFF8FF',
                    100: '#DFF0FF',
                    200: '#B8E3FF',
                    300: '#78CDFF',
                    400: '#1EACFF',
                    500: '#069AF1',
                    600: '#0079CE',
                    700: '#0061A7',
                    800: '#02528A',
                    900: '#084472',
                    950: '#062B4B',
                },
                grayscale: {
                    50: '#FAFAFA',
                    100: '#F5F5F5',
                    200: '#E6E6E6',
                    300: '#D3D3D3',
                    400: '#B7B7B7',
                    500: '#727272',
                    600: '#535353',
                    700: '#404040',
                    800: '#272727',
                    900: '#1A1A1A',
                    950: '#0B0B0B',
                },
                error: {
                    50: '#FDEFEF',
                    100: '#FBDCDB',
                    200: '#F9C0BE',
                    300: '#F69794',
                    400: '#F3635C',
                    500: '#F25046',
                    600: '#DD2F1E',
                    700: '#B62617',
                    800: '#922016',
                    900: '#761E17',
                    950: '#3E0E0A',
                },
                warning: {
                    50: '#FEF6EA',
                    100: '#FDEBCF',
                    200: '#FBD19E',
                    300: '#F8B368',
                    400: '#F58937',
                    500: '#F36C21',
                    600: '#F2581C',
                    700: '#BB3E15',
                    800: '#8F3115',
                    900: '#712A13',
                    950: '#3A150A',
                },
                success: {
                    50: '#F2F9F1',
                    100: '#E1F3E0',
                    200: '#ADEDCE',
                    300: '#9BD097',
                    400: '#6DB267',
                    500: '#54A24C',
                    600: '#3B7636',
                    700: '#315B2D',
                    800: '#294927',
                    900: '#233B23',
                    950: '#132112',
                },
                base: {
                    white: '#FFFFFF',
                    black: '#070707',
                },

                slate: {
                    850: 'hsl(222deg 47% 16%)',
                },
                border: {
                    primary: '#CDCFD2',
                    secondary: '#F5F5F7',
                    dark: '#847379',
                    dark2: '#575757',
                },
                bg: {
                    1: '#F5F5F7',
                    2: '#F9FAFB',
                    3: '#EBF3FF',
                },
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',

                secondary: {
                    DEFAULT: '#52C96C',
                    foreground: 'hsl(var(--secondary-foreground))',
                },

                font: {
                    black: '#000000',
                    white: '#fff',
                    dark: '#847379',
                    dark2: '#181818',
                    dark3: '#575757',
                    gray: '#3E5D66',
                    essential: '#52C96C',
                    disable: '#A5A5A5',
                    unSelect: '#CDCFD2',
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
            },

            screens: {
                sm: '390px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                '2xl': '1536px',
            },

            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
            },
        },
    },
    plugins: [require('tailwindcss-animate'), require('tailwindcss-rtl')],
} satisfies Config

export default config
