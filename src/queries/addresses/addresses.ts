'use client'
const size = process.env.NEXT_PUBLIC_ADDRESS_LIST_SIZE

import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type Location = {
    latitude?: number | null
    longitude?: number | null
}

export type AddressType = {
    id: string
    userId: string
    countryId: string
    stateId: string
    cityId: string
    postalAddress: string
    additionalForAddress:string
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
    additionalForAddress:string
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
    address: {
        address: string
        location: {
            country?: {
                name: string
                id: string
            }
            state?: {
                name: string
                id: string
            }
            city?: {
                name: string
                id: string
                zipCode:string
            }
        }
    }
    location: Location
}

export type NewAddress = {
    id: string
    countryId: string
    cityId: string
    stateId: string
    postalAddress: string
    additionalForAddress:string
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

export interface EditAddress {
    address: {
        isActive: boolean
        id: string
        createdAt: string
        updatedAt: string
        deletedAt: string
        userId: string
        countryId: string
        stateId: string
        cityId: string
        postalAddress: string
        additionalForAddress:string
        postalCode: string
        location: {
            latitude: number
            longitude: number
            address: string
        }
        name: string
        phone: string
        type: 'user'
        city: {
            name: string
        }
        state: {
            isActive: boolean
            name: string
        }
        country: {
            name: string
        }
    }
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

const updateAddressApi = async ({
    data,
    id,
}: {
    id: string
    data: NewAddress
}) => {
    const response = await fetchWithAuth(`/locations/addresses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return response.json()
}

const deleteAddressApi = async (id: string): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/locations/addresses/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
    })
    return response.json()
}

const getAddressWithLocationApi = async (
    location: Location
): Promise<Response<GetAddressWithLocationType>> => {
    const response = await fetchWithAuth(
        `/locations/maps/lat-lng?lat=${location?.latitude}&long=${location?.longitude}`
    )
    return response.json()
}

export const useAddresses = () => {
    const { data: addresses, refetch } = useQuery({
        queryKey: ['AddressList'],
        queryFn: async (): Promise<Response<ResultAddress[]>> => {
            const response = await fetchWithAuth(
                `/locations/addresses?size=${100}&offset=${0}`
            )
            return response.json()
        },
    })

    const newAddress = useMutation({
        mutationFn: addNewAddressApi,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const updateAddress = useMutation({
        mutationFn: updateAddressApi,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const deleteAddress = useMutation({
        mutationFn: deleteAddressApi,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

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

    return {
        newAddress,
        countries,
        states,
        getStates,
        getCities,
        cities,
        addresses,
        getAddressWithLocation,
        deleteAddress,
        updateAddress,
        refetch,
    }
}
