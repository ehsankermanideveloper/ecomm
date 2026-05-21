'use client'
import { forwardRef } from 'react'
import { FONT_FAMILY_PRINT_CAPTURE } from '../printCaptureFonts'
import { BRAND_ACCENT_COLOR, texts } from './constant'
import Title, { type PrintLocale } from './Title'
import Welcome from './Welcome'
import {
    getStoreNamePrintDir,
    PRINT_ARABIC_FONT_FEATURES,
} from './storeNameDir'
import { SCAN_BADGE, STORE_NAME_BADGE } from './badgeConfig'
import PrintBadge, { printCaptureTextStyle } from './PrintBadge'
import { LOGO_INLINE_SVG } from './logoInline'
import { PRINT_PATTERN_SRC } from './printSvgAssets'

const DEFAULT_PRINT_LOCALE: PrintLocale = 'fa-AF'

interface PrintQRCodeProps {
    qrCode: string
    storeName: string
    storeUrl: string
    locale?: PrintLocale
}

const PrintQRCode = forwardRef<HTMLDivElement, PrintQRCodeProps>(
    function PrintQRCode(
        { qrCode, storeName, storeUrl, locale = DEFAULT_PRINT_LOCALE },
        ref
    ) {
        const t = texts[locale]
        const storeNameDir = getStoreNamePrintDir(storeName)

        return (
            <div
                ref={ref}
                dir="rtl"
                data-print-qr-root
                className="relative mx-auto hidden h-[210mm] w-[148mm] flex-col items-center bg-primary-600 p-10 print:flex"
                style={{ fontFamily: FONT_FAMILY_PRINT_CAPTURE }}
            >
                <div
                    data-print-logo=""
                    className="mx-auto mb-4 h-[49px] w-[152px] max-w-[80%] shrink-0 overflow-visible [&>svg]:mx-auto [&>svg]:block [&>svg]:h-[49px] [&>svg]:w-[152px]"
                    role="img"
                    aria-label="Logo"
                    dangerouslySetInnerHTML={{ __html: LOGO_INLINE_SVG }}
                />

                <Welcome
                    locale={locale}
                    storeName={storeName}
                    className="text-2xl font-black"
                    style={printCaptureTextStyle}
                />

                <Title
                    locale={locale}
                    style={printCaptureTextStyle}
                    className="mb-10"
                />

                <div className="mb-4 flex w-full flex-col items-center">
                    <PrintBadge
                        config={SCAN_BADGE}
                        className="relative z-10"
                        style={{ marginBottom: '-13px' }}
                    >
                        {t?.scan}
                    </PrintBadge>

                    <div
                        className="mx-auto aspect-square w-60 rounded-xl border-4 bg-white p-6"
                        style={{ borderColor: BRAND_ACCENT_COLOR }}
                    >
                        <img
                            src={qrCode}
                            alt="Store QR Code"
                            className="size-full rounded-lg object-contain"
                        />
                    </div>
                </div>

                <div className="my-2.5 flex w-full justify-center px-2">
                    <PrintBadge config={STORE_NAME_BADGE} mixedText>
                        <bdi dir={storeNameDir} className="text-center">
                            {storeName}
                        </bdi>
                    </PrintBadge>
                </div>

                <div
                    className="flex flex-col items-center text-center text-white"
                    data-print-store-link-block=""
                >
                    <span
                        className="mb-2 block text-lg font-bold leading-normal"
                        data-print-capture-text=""
                        data-print-store-link-label=""
                        style={{ ...printCaptureTextStyle, fontWeight: 700 }}
                    >
                        {t.titleLink}
                    </span>
                    <span
                        className="block cursor-pointer text-sm leading-normal text-white"
                        data-print-capture-text=""
                        data-print-store-url=""
                        style={{
                            ...printCaptureTextStyle,
                            unicodeBidi: 'plaintext',
                            fontFeatureSettings: PRINT_ARABIC_FONT_FEATURES,
                            fontVariantLigatures: 'common-ligatures contextual',
                            fontWeight: 700,
                        }}
                    >
                        {storeUrl}
                    </span>
                </div>

                <img
                    src={PRINT_PATTERN_SRC}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute bottom-0 left-0 w-full select-none"
                />
            </div>
        )
    }
)

export default PrintQRCode
