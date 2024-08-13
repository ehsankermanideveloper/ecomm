import api from '@/lib/api'

export default async (keyword: string) => {
    return await api(`/search/history?query=${keyword}`, {
        method: 'DELETE',
    })
}
