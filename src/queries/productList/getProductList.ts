const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

type GetProductListProps = { slug: string; query: string }



export const useProductList = (props: GetProductListProps) => {
    return useQuery({
        queryKey: ['data'],
        queryFn: async () => await getProductList(props),
    })
}



export const getProductList = async ({query,slug}: GetProductListProps) => {
    const response = await fetch(`${apiUrl}/market/by-category/${slug}?${query}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.snackbar?.message || 'Login failed')
    }

    return response.json()}