const ENCODED_SEGMENT = /%[0-9A-Fa-f]{2}/

/** Decode route slug segments (handles single or double percent-encoding). */
export function normalizeRouteSlug(raw: string): string {
    if (!raw) return raw

    try {
        let slug = raw
        let safety = 0

        while (ENCODED_SEGMENT.test(slug) && safety < 3) {
            const decoded = decodeURIComponent(slug)
            if (decoded === slug) break
            slug = decoded
            safety += 1
        }

        return slug
    } catch {
        return raw
    }
}

/** Encode a slug for use in API path segments. */
export function encodeSlugForApi(slug: string): string {
    return encodeURIComponent(normalizeRouteSlug(slug))
}
