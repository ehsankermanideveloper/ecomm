import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'

export type sellerRegisterApiType = {
    name: string
    phone: number
    workScope: string
}
export const sellerRegisterApi = async (
    body: sellerRegisterApiType
): Promise<Response<null>> =>
    await fetchWithAuth(`/v1/sellers/register`, {
        method: 'POST',
        body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json' },
    }).then((r) => r.json())

export const sellerWorkScopesApi = async (): Promise<
    Response<
        {
            name: 'برقی او الکترونیکي توکي'
            value: 'electronics'
        }[]
    >
> =>
    await fetchWithAuth(`/v1/sellers/register/work-scopes`).then((r) =>
        r.json()
    )
