const SITE_ORIGIN = 'https://4sough.com'

export const altLang = (slug?: string) => {
    const s = slug ?? ''
    return {
        'fa-AF': `${SITE_ORIGIN}${s}`,
        'ps-AF': `${SITE_ORIGIN}/ps${s}`,
        'en-AF': `${SITE_ORIGIN}/en${s}`,
        'x-default': `${SITE_ORIGIN}${s}`,
    }
}
