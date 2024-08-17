const size = process.env.NEXT_PUBLIC_ADDRESS_LIST_SIZE

import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export type Location = {
    latitude: number
    longitude: number
}

type AddressType = {
    id: string
    userId: string
    countryId: string
    stateId: string
    cityId: string
    postalAddress: string
    postalCode: string
    location: Location
    type: string
    isActive: true
}

type Result = AddressType[]

export type AddressListType = {
    result: Result
    pagination: { total: number; currentPage: number }
    success: boolean
}

export type GetAddressWithLocationType = {
    result: string
    success: boolean
}

export type NewAddress = {
    countryId: string
    cityId: string
    stateId: string
    postalAddress: string
    location: Location
    postalCode: string
    type: 'user' | 'store'
}

const addNewAddressApi = async (item: NewAddress) => {
    const response = await fetchWithAuth('/locations/addresses', {
        method: 'POST',
        body: JSON.stringify(item),
    })
    return response.json()
}

const getAddressWithLocationApi = async (
    location: Location
): Promise<GetAddressWithLocationType> => {
    const response = await fetchWithAuth(
        `/locations/maps?lat=${location?.latitude}&long=${location?.longitude}`
    )
    return response.json()
}

export const useAddresses = () => {
    const newAddress = useMutation({ mutationFn: addNewAddressApi })
    const countries = useQuery({
        queryKey: ['countries'],
        queryFn: () => fetchWithAuth('locations/cities'),
    })
    const states = useMutation({
        mutationFn: (countryId: string) =>
            fetchWithAuth(`locations/states?countryId=${countryId}`),
    })
    const cities = useMutation({
        mutationFn: (stateId: string) =>
            fetchWithAuth(`locations/cities?stateId=${stateId}`),
    })

    const getAddressWithLocation = useMutation({
        mutationFn: getAddressWithLocationApi,
    })

    const getAddresses = useInfiniteQuery({
        queryKey: ['AddressList'],
        queryFn: async ({ pageParam }): Promise<AddressListType> => {
            const response = await fetchWithAuth(
                `/locations/addresses?size=${size}&offset=${pageParam}`
            )
            return await response.json()
        },
        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            firstPage?.pagination?.currentPage - 1,
        getNextPageParam: (lastPage) =>
            lastPage?.pagination?.currentPage + 1 ?? null,
    })

    return {
        newAddress,
        countries,
        states,
        cities,
        getAddresses,
        getAddressWithLocation,
    }
}
