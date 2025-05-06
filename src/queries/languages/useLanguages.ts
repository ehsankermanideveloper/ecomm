import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type LanguagesResultType = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string
    name: string
    localeName: string
    localeCode: string
    status: 1 | 0
    flagUrl: string
    countryCode: string
    isDefault: boolean
    direction: 'ltr' | 'rtl'
}

export const languages = async (): Promise<Response<LanguagesResultType[]>> =>
    await fetchWithAuth(`/v1/languages`).then((r) => r.json())

export default function useLanguages() {
    return useQuery({
        refetchOnMount: false,
        refetchOnReconnect: false,
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 60,

        queryKey: ['languages'],
        queryFn: languages,
    })
}
