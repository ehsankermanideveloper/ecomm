'use client'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { BRAND_ACCENT_COLOR, type PrintLocale } from './constant'

export type { PrintLocale }

interface TitleProps {
    locale: PrintLocale
    className?: string
    style?: CSSProperties
}

const Accent = ({ children }: { children: ReactNode }) => (
    <span style={{ color: BRAND_ACCENT_COLOR }}>{children}</span>
)

const TITLE_CONTENT: Record<PrintLocale, { dir?: 'rtl'; content: ReactNode }> =
    {
        'fa-AF': {
            dir: 'rtl',
            content: (
                <>
                    از فـروشگاه ما در وبسایت و اپلیکیشن <Accent>چهارسوق</Accent>{' '}
                    خرید کنید و بـا <Accent>ارسال رایگان</Accent>، درب مــنـــزل
                    تحویل بگیریـد.
                </>
            ),
        },
        en: {
            content: (
                <>
                    Buy from our store on the website and application{' '}
                    <Accent>Four Squares</Accent> and receive it for free at
                    your door.
                </>
            ),
        },
        ps: {
            content: (
                <>
                    له زموږ د پلورنځي څخه د ویب‌سایټ او اپلیکیشن له لارې پیرود
                    وکړئ، <Accent>څلور بازارونه</Accent>، او خپلې توکې به وړیا
                    ستاسو تر دروازې در رسیږي.
                </>
            ),
        },
    }

export default function Title({ locale, className, style }: TitleProps) {
    const entry = TITLE_CONTENT[locale]
    if (!entry) return null

    return (
        <div
            className={cn(
                'max-w-md text-center text-2xl font-black leading-relaxed text-white',
                className
            )}
            data-print-capture-text=""
            style={{
                ...style,
            }}
            dir={entry.dir}
        >
            {entry.content}
        </div>
    )
}
