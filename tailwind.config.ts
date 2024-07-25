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
