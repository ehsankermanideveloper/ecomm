import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type CountriesResultType = {
    id: string
    name: string
    logo: string
    swiftCode?: string
    iban?: string
}

export default async function getCountryFetch(
    orderCode: string | undefined
): Promise<Response<CountriesResultType[]>> {
    return await fetchWithAuth(`/v1/orders/available-banks/${orderCode}`).then(
        (r) => r.json()
    )
}
