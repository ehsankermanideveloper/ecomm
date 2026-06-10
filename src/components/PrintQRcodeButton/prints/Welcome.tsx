'use client'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import {
    FONT_FAMILY_PRINT_CAPTURE,
    PRINT_YEKAN_FA_FAMILY_NAME,
} from '../printCaptureFonts'
import { WELCOME_TEXT } from './badgeConfig'
import { BRAND_ACCENT_COLOR, type PrintLocale } from './constant'
import { headerCopy } from './headerCopy'
import { printCaptureTextStyle } from './PrintBadge'
import {
    getStoreNamePrintDir,
    PRINT_ARABIC_FONT_FEATURES,
} from './storeNameDir'

const WELCOME_LANG: Record<PrintLocale, string> = {
    'fa-AF': 'fa',
    en: 'en',
    ps: 'ps',
}

function welcomeFontFamily(locale: PrintLocale): string {
    return headerCopy[locale].direction === 'rtl'
        ? `"${PRINT_YEKAN_FA_FAMILY_NAME}", Tahoma, sans-serif`
        : FONT_FAMILY_PRINT_CAPTURE
}

interface WelcomeProps {
    locale: PrintLocale
    storeName: string
    className?: string
    style?: CSSProperties
}

export default function Welcome({
    locale,
    storeName,
    className,
    style,
}: WelcomeProps) {
    const copy = headerCopy[locale]
    const storeNameDir = getStoreNamePrintDir(storeName)
    const fontFamily = welcomeFontFamily(locale)
    const storeFontFamily =
        storeNameDir === 'ltr' ? FONT_FAMILY_PRINT_CAPTURE : fontFamily

    const segmentStyle: CSSProperties = {
        fontFamily,
        fontFeatureSettings: PRINT_ARABIC_FONT_FEATURES,
        fontVariantLigatures: 'common-ligatures contextual',
    }

    return (
        <div
            className={cn('w-full max-w-xs text-center', className)}
            data-print-welcome=""
            data-print-capture-text=""
            dir={copy.direction}
            lang={WELCOME_LANG[locale]}
            style={{
                color: BRAND_ACCENT_COLOR,
                fontSize: WELCOME_TEXT.fontSize,
                fontWeight: WELCOME_TEXT.fontWeight,
                lineHeight: WELCOME_TEXT.lineHeight,
                textAlign: 'center',
                ...printCaptureTextStyle,
                ...style,
            }}
        >
            <span className="inline" dir={copy.direction} style={segmentStyle}>
                {copy.welcomeBefore}
            </span>
            <bdi
                className="inline"
                dir={storeNameDir}
                style={{
                    ...segmentStyle,
                    fontFamily: storeFontFamily,
                    unicodeBidi: 'embed',
                }}
            >
                {storeName}
            </bdi>
            <span className="inline" dir={copy.direction} style={segmentStyle}>
                {copy.welcomeAfter}
            </span>
        </div>
    )
}
