import {
    FONT_FAMILY_PRINT_CAPTURE,
    PRINT_YEKAN_FA_FAMILY_NAME,
} from './printCaptureFonts'
import { rasterizeTextForPrint } from './printTextRaster'
import { BRAND_ACCENT_COLOR } from './prints/constant'
import {
    SCAN_BADGE,
    STORE_NAME_BADGE,
    STORE_URL_TEXT,
    WELCOME_TEXT,
} from './prints/badgeConfig'
import { getStoreNamePrintDir } from './prints/storeNameDir'

type RestoreFn = () => void

function applyBadgeFlexCentering(
    badge: HTMLElement,
    img: HTMLImageElement
): void {
    badge.style.display = 'inline-flex'
    badge.style.alignItems = 'center'
    badge.style.justifyContent = 'center'
    badge.style.paddingTop = '0'
    badge.style.paddingBottom = '0'
    badge.style.lineHeight = 'normal'
    img.style.display = 'block'
    img.style.margin = '0'
    img.style.verticalAlign = 'middle'
}

function createRasterImage(
    text: string,
    options: {
        fontSize: number
        fontWeight: number
        dir: 'rtl' | 'ltr'
        color?: string
        fontFamily?: string
        paddingX?: number
    }
): HTMLImageElement | null {
    const { dataUrl, width, height } = rasterizeTextForPrint({
        text,
        fontSize: options.fontSize,
        fontWeight: options.fontWeight,
        color: options.color ?? '#ffffff',
        dir: options.dir,
        fontFamily: options.fontFamily,
        paddingX: options.paddingX,
    })
    if (!dataUrl) return null

    const img = document.createElement('img')
    img.src = dataUrl
    img.alt = text
    img.width = width
    img.height = height
    return img
}

function replaceTextNodeWithRasterImage(
    host: HTMLElement,
    text: string,
    options: { fontSize: number; fontWeight: number; dir: 'rtl' | 'ltr' }
): RestoreFn | null {
    const img = createRasterImage(text, options)
    if (!img) return null

    const textNode = Array.from(host.childNodes).find(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
    )
    if (!textNode) return null

    const parent = textNode.parentNode
    parent?.replaceChild(img, textNode)
    if (host.hasAttribute('data-print-capture-badge')) {
        applyBadgeFlexCentering(host, img)
    }

    return () => {
        if (img.parentNode) {
            img.parentNode.replaceChild(textNode, img)
        }
        textNode.textContent = text
    }
}

function replaceElementWithRasterImage(
    element: HTMLElement,
    options: {
        fontSize: number
        fontWeight: number
        dir: 'rtl' | 'ltr'
        color?: string
        fontFamily?: string
        paddingX?: number
        badgeHost?: HTMLElement
        extraImgAttrs?: Record<string, string>
        imgStyle?: Partial<CSSStyleDeclaration>
    }
): RestoreFn | null {
    const text = element.textContent?.trim()
    if (!text) return null

    const img = createRasterImage(text, {
        fontSize: options.fontSize,
        fontWeight: options.fontWeight,
        dir: options.dir,
        color: options.color,
        fontFamily: options.fontFamily,
        paddingX: options.paddingX,
    })
    if (!img) return null

    if (options.extraImgAttrs) {
        Object.entries(options.extraImgAttrs).forEach(([key, value]) => {
            img.setAttribute(key, value)
        })
    }
    if (options.imgStyle) {
        Object.assign(img.style, options.imgStyle)
    }

    const badgeHost = options.badgeHost
    if (badgeHost) {
        applyBadgeFlexCentering(badgeHost, img)
    }

    const parent = element.parentNode
    parent?.replaceChild(img, element)

    return () => {
        if (img.parentNode) {
            img.parentNode.replaceChild(element, img)
        }
        element.textContent = text
    }
}

export function applyTextRasterToPrintRoot(root: HTMLElement): RestoreFn[] {
    const restores: RestoreFn[] = []

    const welcomeEl = root.querySelector<HTMLElement>('[data-print-welcome]')
    if (welcomeEl?.textContent?.trim()) {
        const dir = welcomeEl.getAttribute('dir') === 'ltr' ? 'ltr' : 'rtl'
        const welcomeFontFamily =
            dir === 'rtl'
                ? `"${PRINT_YEKAN_FA_FAMILY_NAME}", Tahoma, sans-serif`
                : FONT_FAMILY_PRINT_CAPTURE
        const restore = replaceElementWithRasterImage(welcomeEl, {
            fontSize: WELCOME_TEXT.fontSize,
            fontWeight: WELCOME_TEXT.fontWeight,
            dir,
            color: BRAND_ACCENT_COLOR,
            fontFamily: welcomeFontFamily,
            paddingX: 8,
            imgStyle: { display: 'block', margin: '0 auto', maxWidth: '100%' },
        })
        if (restore) restores.push(restore)
    }

    const scanBadge = root.querySelector<HTMLElement>(
        '[data-print-capture-badge]:not([data-print-mixed-text])'
    )
    if (scanBadge?.textContent?.trim()) {
        const restore = replaceTextNodeWithRasterImage(
            scanBadge,
            scanBadge.textContent.trim(),
            {
                fontSize: SCAN_BADGE.fontSize,
                fontWeight: SCAN_BADGE.fontWeight,
                dir: 'rtl',
            }
        )
        if (restore) restores.push(restore)
    }

    const storeBadge = root.querySelector('[data-print-mixed-text]')
    const storeBdi = storeBadge?.querySelector('bdi')
    if (storeBdi instanceof HTMLElement && storeBdi.textContent?.trim()) {
        const text = storeBdi.textContent.trim()
        const restore = replaceElementWithRasterImage(storeBdi, {
            fontSize: STORE_NAME_BADGE.fontSize,
            fontWeight: STORE_NAME_BADGE.fontWeight,
            dir: getStoreNamePrintDir(text),
            badgeHost:
                storeBadge instanceof HTMLElement ? storeBadge : undefined,
        })
        if (restore) restores.push(restore)
    }

    const urlEl = root.querySelector<HTMLElement>('[data-print-store-url]')
    if (urlEl) {
        const restore = replaceElementWithRasterImage(urlEl, {
            fontSize: STORE_URL_TEXT.fontSize,
            fontWeight: STORE_URL_TEXT.fontWeight,
            dir: getStoreNamePrintDir(urlEl.textContent ?? ''),
            paddingX: 2,
            extraImgAttrs: { 'data-print-store-url': '' },
            imgStyle: { display: 'block', margin: '0 auto' },
        })
        if (restore) restores.push(restore)
    }

    return restores
}
