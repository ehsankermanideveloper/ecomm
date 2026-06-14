export const normalizeUrl = (url: string) => {
    try {
        return decodeURIComponent(url)
    } catch {
        return url
    }
}