import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type SupportResult = {
    email?: string
    phone?: string
    address?: string
    workTime?: string
    name?: {
        en: string
        fa: string
        ps: string
        'fa-AF': string
    }
    social?: { name: string; link: string }[]
    static?: {
        policyLink: string
        aboutUsLink: string
        contactUsLink: string
        privacyPolicyLink: string
    }

    androidDownloadLink?: string
    iosDownloadLink?: string
    copyRight?: string
    bank?: {
        name: string
        account: {
            name: string
            numberAFN: string
            numberUSD?: string
        }
        IBAN?: string
    }
}

export default function useSupport() {
    return useQuery({
        queryKey: ['support'],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<Response<SupportResult>> =>
            await fetchWithAuth('/v1/settings/support').then((r) => r.json()),
    })
}
