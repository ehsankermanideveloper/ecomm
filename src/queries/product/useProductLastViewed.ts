'use client'
import { useQuery } from '@tanstack/react-query'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import useUserData from '../user/useUserData'

export type TLastViewedProductProps = {
    locale?: string
    offset?: number
    size?: number
}

export type TLastViewedProductResult = {
    data: ProductPLP[]
    title: string
    description: string
    typeName: string
    viewAll: {
        exist: boolean
        url: string
    }
}

export const lastViewedProductApi = async ({
    locale,
    offset = 0,
    size = 20,
}: TLastViewedProductProps): Promise<Response<TLastViewedProductResult>> => {
    return fetchWithAuth(
        `/v1/market/last-viewed-products?offset=${offset}&size=${size}`,
        {
            headers: locale ? { 'Accept-Language': locale } : {},
            next: { revalidate: 2 * 60 },
        }
    ).then((r) => r.json())
}

export default function useProductLastViewed({
    locale,
}: TLastViewedProductProps) {
    const { accessToken } = useUserData()

    return useQuery({
        queryKey: ['last-viewed-products', locale],
        queryFn: () => lastViewedProductApi({ locale }),
        retry: 1,
        enabled: !!accessToken,
    })
}
