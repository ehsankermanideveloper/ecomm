import type { Config } from 'tailwindcss'

const config = {
    darkMode: ['class'],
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
                grayscale: {
                    '50': '#F5F7F8',
                    '100': '#EDF0F2',
                    '200': '#DEE3E7',
                    '300': '#C9D0D8',
                    '400': '#B2BBC7',
                    '500': '#98A2B3',
                    '600': '#878FA4',
                    '700': '#747B8E',
                    '800': '#5F6574',
                    '900': '#50545F',
                    '950': '#2F3237',
                },
                error: {
                    '50': '#FFF1F3',
                    '100': '#FFDFE3',
                    '200': '#FFC5CC',
                    '300': '#FF9CA8',
                    '400': '#FF6477',
                    '500': '#DF5D54',
                    '600': '#CB4137',
                    '700': '#C80D24',
                    '800': '#A50F21',
                    '900': '#891321',
                    '950': '#4B040D',
                },
                warning: {
                    '50': '#FEFEE8',
                    '100': '#FCFDC4',
                    '200': '#FBF98D',
                    '300': '#F9EE4B',
                    '400': '#F5DF1A',
                    '500': '#E5C60D',
                    '600': '#C69B08',
                    '700': '#9E700A',
                    '800': '#825811',
                    '900': '#6F4814',
                    '950': '#412607',
                },
                success: {
                    '50': '#EDFCF5',
                    '100': '#D4F7E4',
                    '200': '#ADEDCE',
                    '300': '#77DEB2',
                    '400': '#40C792',
                    '500': '#20BF86',
                    '600': '#108B62',
                    '700': '#0D6F50',
                    '800': '#0D5841',
                    '900': '#0B4936',
                    '950': '#05291F',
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
