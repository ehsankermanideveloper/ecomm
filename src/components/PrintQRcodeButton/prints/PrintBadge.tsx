'use client'
import type { CSSProperties, ReactNode } from 'react'
import { FONT_FAMILY_PRINT_CAPTURE } from '../printCaptureFonts'
import { BRAND_ACCENT_COLOR } from './constant'
import type { SCAN_BADGE, STORE_NAME_BADGE } from './badgeConfig'
import { PRINT_ARABIC_FONT_FEATURES } from './storeNameDir'
import { cn } from '@/lib/utils'

type BadgeConfig = typeof SCAN_BADGE | typeof STORE_NAME_BADGE

const printCaptureTextStyle = {
    fontFamily: FONT_FAMILY_PRINT_CAPTURE,
}

interface PrintBadgeProps {
    children: ReactNode
    config: BadgeConfig
    mixedText?: boolean
    className?: string
    style?: CSSProperties
}

export default function PrintBadge({
    children,
    config,
    mixedText = false,
    className = '',
    style,
}: PrintBadgeProps) {
    return (
        <span
            className={cn('rounded-full text-white', className)}
            data-print-capture-text=""
            data-print-capture-badge=""
            data-print-badge-height={config.height}
            {...(mixedText ? { 'data-print-mixed-text': '' } : {})}
            style={{
                ...printCaptureTextStyle,
                backgroundColor: BRAND_ACCENT_COLOR,
                fontWeight: config.fontWeight,
                fontSize: `${config.fontSize}px`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxSizing: 'border-box',
                height: `${config.height}px`,
                paddingLeft: config.paddingX,
                paddingRight: config.paddingX,
                ...(mixedText && {
                    unicodeBidi: 'isolate',
                    fontFeatureSettings: PRINT_ARABIC_FONT_FEATURES,
                    fontVariantLigatures: 'common-ligatures contextual',
                }),
                ...style,
            }}
        >
            {children}
        </span>
    )
}

export { printCaptureTextStyle }
