import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type FiltersResultType = {
    sorts: {
        value: number | string
        name: string
    }[]
}

export enum FilterTypeEnum {
    REVIEW_LIST = 'REVIEW_LIST',
}

export const getFiltersApi = async (
    type: FilterTypeEnum
): Promise<Response<FiltersResultType>> =>
    await fetchWithAuth(`/v1/filters/${type}`).then((r) => r.json())

export default function useFilter(type: FilterTypeEnum) {
    return useQuery({
        refetchOnMount: false,
        queryKey: ['filters', type],
        queryFn: async () => await getFiltersApi(type),
    })
}
