import type { Config } from 'tailwindcss'

const config = {
    darkMode: ['class'],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
    ],
    prefix: '',
    theme: {
        fontFamily: {
            sans: ['DM Sans', 'sans-serif'],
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
                Primary: {
                    '50': '#F0F7FE',
                    '100': '#D8E8FB',
                    '200': '#C1D9F9',
                    '300': '#AACDF9',
                    '400': '#94BEDF',
                    '500': '#74A8E7',
                    '600': '#5797D8',
                    '700': '#3B85C7',
                    '800': '#2A64A3',
                    '900': '#1E4281',
                    '950': '#1C2A5F',
                },
                Grayscale: {
                    '50': '#F7F7F8',
                    '100': '#E1E2F2',
                    '200': '#CBD3E7',
                    '300': '#B7C0C8',
                    '400': '#A2B2C7',
                    '500': '#8DA2B3',
                    '600': '#787FA4',
                    '700': '#576E74',
                    '800': '#555F5F',
                    '900': '#3F3237',
                    '950': '#2F3237',
                },
                Error: {
                    '50': '#FFF3F3',
                    '100': '#FFE9E3',
                    '200': '#FFC9CC',
                    '300': '#FFA8AB',
                    '400': '#FA6277',
                    '500': '#F34343',
                    '600': '#F2233C',
                    '700': '#D20824',
                    '800': '#A9031F',
                    '900': '#890321',
                    '950': '#4B0D0D',
                },
                Warning: {
                    '50': '#FFEBB0',
                    '100': '#FDF0C4',
                    '200': '#F9F180',
                    '300': '#FEEF4B',
                    '400': '#F5E31A',
                    '500': '#C8C50D',
                    '600': '#A69908',
                    '700': '#7F7A0A',
                    '800': '#8B5811',
                    '900': '#9F4514',
                    '950': '#614807',
                },
                Success: {
                    '50': '#E0FDF5',
                    '100': '#CDF7E4',
                    '200': '#ADD8CE',
                    '300': '#77DED2',
                    '400': '#4CC7C2',
                    '500': '#20BF86',
                    '600': '#10BD82',
                    '700': '#00AF50',
                    '800': '#005341',
                    '900': '#003E35',
                    '950': '#013259',
                },
                Base: {
                    White: '#FFFFFF',
                    Black: '#000000',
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
                    3: '#F0F7FE',
                },
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                primary: {
                    DEFAULT: '#3570DB',
                    foreground: 'hsl(var(--primary-foreground))',
                },
                secondary: {
                    DEFAULT: '#52C96C',
                    foreground: 'hsl(var(--secondary-foreground))',
                },
                error: {
                    DEFAULT: '#F02D3A',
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
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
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
    plugins: [require('tailwindcss-animate')],
} satisfies Config

export default config
