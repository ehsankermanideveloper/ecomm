import api from '@/lib/api'

export default async (q: string, offset?: string, size?: string) => {
    return api(`/search/global?offset=${offset ?? 0}&size=${size ?? 20}&q=${q}`)
}
