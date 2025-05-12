import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type SupportResult = {
    email: string
    phone: string
    address: string
    name: {
        en: string
        fa: string
        ps: string
        'fa-AF': string
    }
    instaLink: string
    policyLink: string
    aboutUsLink: string
    facebookLink: string
    telegramLink: string
    contactUsLink: string
    privacyPolicyLink: string
}

// type Support = {
//     email: string
//     phone: string
//     address: string
//     name: {
//         en: string
//         fa: string
//         ps: string
//         'fa-AF': string
//     }
//     social: { name: string; link: string }[]
//     staticLink: {
//         privacyPolicy: string
//         contactUs: string
//         aboutUs: string
//     }
// }

export default function useSupport() {
    return useQuery({
        queryKey: ['support'],
        queryFn: async (): Promise<Response<SupportResult>> =>
            await fetchWithAuth('/v1/settings/support').then((r) => r.json()),
    })
}
