import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export enum EnumFilterNames {
    REVIEW_LIST = 'REVIEW_LIST',
}

export interface IFilterResult {
    filters: []
    sorts: {
        value: number
        name: string
    }[]
}

export interface IFiltersApi {
    filterName: EnumFilterNames
}

export const filtersApi = async ({
    filterName,
}: IFiltersApi): Promise<Response<IFilterResult>> =>
    await fetchWithAuth(`/v1/filters/${filterName}`).then((res) => res.json())

export const useFilters = ({ filterName }: IFiltersApi) => {
    return useQuery({
        queryKey: ['fitlers', filterName],
        queryFn: async () => await filtersApi({ filterName }),
    })
}
