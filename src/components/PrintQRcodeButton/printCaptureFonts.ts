import yekanEnBlackTtf from '@/app/fonts/yekan/ttf/YEKAN-BAKH-EN-08-FAT.ttf'
import yekanEnBoldTtf from '@/app/fonts/yekan/ttf/YEKAN-BAKH-EN-06-BOLD.ttf'
import yekanEnHeavyTtf from '@/app/fonts/yekan/ttf/YEKAN-BAKH-EN-07-HEAVY.ttf'
import yekanEnRegTtf from '@/app/fonts/yekan/ttf/YEKAN-BAKH-EN-04-REGULAR.ttf'
import yekanFaBlackWoff2 from '@/app/fonts/yekan/woff2/YekanBakh-Black.woff2'
import yekanFaBoldWoff2 from '@/app/fonts/yekan/woff2/YekanBakh-Bold.woff2'
import yekanFaExtraBoldWoff2 from '@/app/fonts/yekan/woff2/YekanBakh-ExtraBold.woff2'
import yekanFaRegWoff2 from '@/app/fonts/yekan/woff2/YekanBakh-Regular.woff2'

/**
 * Print / capture font setup:
 *  - "Yekan"    → Yekan Bakh (Persian + Latin; normal width woff2 faces).
 *                 Placed FIRST so the rasterizer uses a single set of vertical
 *                 metrics for ALL glyphs in mixed-script runs (Persian text
 *                 with embedded Latin brand names). Mixing two families inside
 *                 one line caused html2canvas to anchor Persian glyphs below
 *                 the Latin baseline.
 *  - "Yekan En" → Latin-only TTF fallback. Kept only for the rare case where
 *                 a glyph is missing from Yekan Bakh.
 *
 * Faces are registered for the exact weights used by the print canvas
 * (400 / 700 / 800 / 900) with `font-stretch: 100%` so html2canvas always
 * picks the normal-width face, regardless of which face the live document
 * happened to match via the broader global stylesheet.
 */
export const PRINT_YEKAN_FAMILY_NAME = 'Yekan En' as const
export const PRINT_YEKAN_FA_FAMILY_NAME = 'Yekan' as const

export const FONT_FAMILY_PRINT_CAPTURE = `"${PRINT_YEKAN_FAMILY_NAME}", "${PRINT_YEKAN_FA_FAMILY_NAME}", Tahoma, "Segoe UI", sans-serif`

type FontFormat = 'truetype' | 'woff2'
type FontWeight = 400 | 700 | 800 | 900

interface PrintCaptureFontSource {
    family: string
    source: string
    weight: FontWeight
    format: FontFormat
}

const PRINT_CAPTURE_FONT_SOURCES: readonly PrintCaptureFontSource[] = [
    {
        family: PRINT_YEKAN_FA_FAMILY_NAME,
        source: yekanFaRegWoff2,
        weight: 400,
        format: 'woff2',
    },
    {
        family: PRINT_YEKAN_FA_FAMILY_NAME,
        source: yekanFaBoldWoff2,
        weight: 700,
        format: 'woff2',
    },
    {
        family: PRINT_YEKAN_FA_FAMILY_NAME,
        source: yekanFaExtraBoldWoff2,
        weight: 800,
        format: 'woff2',
    },
    {
        family: PRINT_YEKAN_FA_FAMILY_NAME,
        source: yekanFaBlackWoff2,
        weight: 900,
        format: 'woff2',
    },
    {
        family: PRINT_YEKAN_FAMILY_NAME,
        source: yekanEnRegTtf,
        weight: 400,
        format: 'truetype',
    },
    {
        family: PRINT_YEKAN_FAMILY_NAME,
        source: yekanEnBoldTtf,
        weight: 700,
        format: 'truetype',
    },
    {
        family: PRINT_YEKAN_FAMILY_NAME,
        source: yekanEnHeavyTtf,
        weight: 800,
        format: 'truetype',
    },
    {
        family: PRINT_YEKAN_FAMILY_NAME,
        source: yekanEnBlackTtf,
        weight: 900,
        format: 'truetype',
    },
]

const PRINT_CAPTURE_STYLE_ID = 'print-capture-yekan-faces'

/** Loading these explicit (weight, size) pairs guarantees `document.fonts.load`
 *  resolves to the right faces for every weight/size combo used by the print
 *  canvas. Must include EVERY weight rendered by `PrintQRCode`, otherwise
 *  html2canvas may capture the fallback face for the missing weight. */
const FONT_LOAD_DESCRIPTORS = [
    { weight: 400, size: 14 },
    { weight: 700, size: 14 },
    { weight: 800, size: 14 },
    { weight: 800, size: 18 },
    { weight: 900, size: 24 },
] as const

function fontFaceRule({
    family,
    source,
    weight,
    format,
}: PrintCaptureFontSource): string {
    return `
@font-face {
  font-family: '${family}';
  font-style: normal;
  font-weight: ${weight};
  font-display: block;
  font-stretch: 100%;
  src: url('${source}') format('${format}');
}`
}

export function getPrintCaptureFontFaceCss(): string {
    return PRINT_CAPTURE_FONT_SOURCES.map(fontFaceRule).join('')
}

let mainDocStyleInjected = false

export function ensurePrintCaptureFontFacesIn(doc: Document): void {
    if (doc === document) {
        if (mainDocStyleInjected) return
        mainDocStyleInjected = true
    }
    if (doc.getElementById(PRINT_CAPTURE_STYLE_ID)) return

    const styleEl = doc.createElement('style')
    styleEl.id = PRINT_CAPTURE_STYLE_ID
    styleEl.textContent = getPrintCaptureFontFaceCss()
    doc.head.appendChild(styleEl)
}

/** Must never reject: a failed FontFace load would block PDF export entirely. */
async function loadFamilyWeights(quotedFamily: string): Promise<void> {
    await Promise.all(
        FONT_LOAD_DESCRIPTORS.map(({ weight, size }) =>
            document.fonts
                .load(`${weight} ${size}px ${quotedFamily}`)
                .catch(() => undefined)
        )
    )
}

export async function loadPrintCaptureFonts(): Promise<void> {
    ensurePrintCaptureFontFacesIn(document)
    await Promise.all([
        loadFamilyWeights(`"${PRINT_YEKAN_FA_FAMILY_NAME}"`),
        loadFamilyWeights(`"${PRINT_YEKAN_FAMILY_NAME}"`),
    ])
    await document.fonts.ready
}
