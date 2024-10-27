'use client'
const size = process.env.NEXT_PUBLIC_ADDRESS_LIST_SIZE

import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type Location = {
    latitude: number
    longitude: number
}

export type AddressType = {
    id: string
    userId: string
    countryId: string
    stateId: string
    cityId: string
    postalAddress: string
    postalCode: string
    location: Location
    name: string
    phone: string
    type: string
    isActive: boolean
}

type Result = AddressType[]

export type ResultAddress = {
    isActive: string
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string
    userId: string
    countryId: string
    stateId: string
    cityId: string
    postalAddress: string
    postalCode: string
    location: {
        latitude: number
        longitude: number
        address: string
    }
    name: string
    phone: string
    type: string
    city: {
        name: string
    }
    state: {
        isActive: true
        name: string
    }
    country: {
        name: string
    }
}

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
    name: string
    phone: string
    type: 'user' | 'store'
}
export type CountryType = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    name: string
    phoneCode: string
    isActive: boolean
}

export type CountriesType = {
    success: boolean
    result: CountryType[]
}

export type StateType = {
    isActive: boolean
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    name: string
    countryId: string
    location: {}
}

export type StatesType = {
    success: boolean
    result: StateType[]
}

export type CityType = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    name: string
    stateId: string
    tz: string
    isActive: boolean
}
export type citiesType = {
    result: CityType[]
    success: boolean
}

const addNewAddressApi = async (item: NewAddress) => {
    const response = await fetchWithAuth('/locations/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
    })
    return response.json()
}

const getAddressWithLocationApi = async (
    location: Location
): Promise<GetAddressWithLocationType> => {
    const response = await fetchWithAuth(
        `/locations/maps/lat-lng?lat=${location?.latitude}&long=${location?.longitude}`
    )
    return response.json()
}

export const useAddresses = () => {
    const newAddress = useMutation({ mutationFn: addNewAddressApi })
    const { data: countries } = useQuery({
        queryKey: ['countries'],
        queryFn: async (): Promise<CountriesType> => {
            const response = await fetchWithAuth('/locations/countries')
            return await response.json()
        },
    })
    const { data: states, mutate: getStates } = useMutation({
        mutationFn: async (countryId: string): Promise<StatesType> => {
            const response = await fetchWithAuth(
                `/locations/states?countryId=${countryId}`
            )
            return await response.json()
        },
    })
    const { data: cities, mutate: getCities } = useMutation({
        mutationFn: async (stateId: string): Promise<citiesType> => {
            const response = await fetchWithAuth(
                `/locations/cities?stateId=${stateId}`
            )
            return await response.json()
        },
    })

    const getAddressWithLocation = useMutation({
        mutationFn: getAddressWithLocationApi,
    })

    const getAddresses = useInfiniteQuery({
        queryKey: ['AddressList'],
        queryFn: async ({ pageParam }): Promise<Response<ResultAddress[]>> => {
            const response = await fetchWithAuth(
                `/locations/addresses?size=${size}&offset=${pageParam}`
            )
            return await response.json()
        },
        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            firstPage?.pagination?.currentPage - 1,
        getNextPageParam: (lastPage) =>
            lastPage?.pagination?.currentPage != null
                ? lastPage.pagination.currentPage + 1
                : null,
    })

    return {
        newAddress,
        countries,
        states,
        getStates,
        getCities,
        cities,
        getAddresses,
        getAddressWithLocation,
    }
}
