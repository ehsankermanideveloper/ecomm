'use client'

import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import useUserData from '../user/useUserData'

export type Location = {
    latitude?: number | null
    longitude?: number | null
}

export type AddressType = {
    isActive: boolean
    id: string
    createdAt: string
    postalAddress: string
    additionalForAddress: string
    postalCode: string
    location?: {
        address?: {
            address?: string
            location?: {
                country: {
                    name: string
                    id: string
                }
                state: {
                    name: string
                    id: string
                }
                city: {
                    name: string
                    id: string
                    zipCode: number
                }
            }
        }
        latitude?: number
        longitude?: number
    }
    name: string
    phone: string
    type: string
    city: {
        id: string
        name: string
        zipCode: string
    }
    country: {
        id: string
        name: string
    }
    state: {
        isActive: boolean
        id: string
        name: string
    }
    label?: string
    isDefault?: boolean
    deliveryDescription?: string
    isRecipientMyself?: boolean
}

export type GetAddressWithLocationType = {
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
            zipCode: string
        }
    }
}

export type NewAddress = {
    id?: string
    countryId?: string
    cityId?: string
    stateId?: string
    postalAddress?: string
    additionalForAddress?: string
    location?: Partial<Location>
    postalCode?: string
    name?: string
    phone?: string
    type?: 'user' | 'store'
}

export type CountryType = {
    countryCode: string
    flagUrl: string
    id: string
    name: string
    phonePrefix: string
    phoneValidation: {
        regex: string
        length: number
        placeHolder: string
    }
    length: number
    placeHolder: string
    regex: string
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
    googleLocale: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    name: string
    stateId: string
    tz: string
    isActive: boolean
}

const addNewAddressApi = async (item: NewAddress) => {
    const response = await fetchWithAuth('/v1/locations/addresses', {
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
}): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/v1/locations/addresses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return response.json()
}

const deleteAddressApi = async (id: string): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/v1/locations/addresses/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
    })
    return response.json()
}

const deleteAddressFromCartApi = async ({
    addressId,
    cartId,
}: {
    addressId: string
    cartId: string
}): Promise<Response<null>> => {
    const response = await fetchWithAuth(
        `/v2/carts/${cartId}/address/${addressId}`,
        {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
        }
    )
    return response.json()
}

const defaultAddressApi = async (addressId: string): Promise<Response<null>> =>
    await fetchWithAuth(`/v1/locations/addresses/set-default/${addressId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
    }).then((r) => r.json())

const getAddressWithLocationApi = async (
    location: Partial<Location>
): Promise<Response<GetAddressWithLocationType>> => {
    const response = await fetchWithAuth(
        `/v1/locations/maps/lat-lng?lat=${location?.latitude}&long=${location?.longitude}`
    )
    return response.json()
}

export const useAddresses = () => {
    const { user } = useUserData()
    const {
        data: addresses,
        refetch,
        isPending: isAddressesPending,
    } = useQuery({
        queryKey: ['AddressList', user],
        enabled: !!user,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<Response<AddressType[]>> =>
            await fetchWithAuth(
                `/v1/locations/addresses?size=${100}&offset=${0}`
            ).then((r) => r.json()),
        placeholderData: keepPreviousData,
    })

    const newAddress = useMutation({
        mutationFn: addNewAddressApi,
        onSuccess: (data) => {
            if (data?.success) {
                refetch()
                toast.success(data?.snackbar?.message)
            } else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const defaultAddress = useMutation({ mutationFn: defaultAddressApi })

    const updateAddress = useMutation({
        mutationFn: updateAddressApi,
        onSuccess: (data) => {
            if (data?.success) {
                refetch()
                toast.success(data?.snackbar?.message)
            } else toast.error(data?.snackbar?.message)
        },
        onError: () => {
            toast.error('Something went wrong!')
        },
    })

    const deleteAddress = useMutation({
        mutationFn: deleteAddressApi,
        onError: () => {
            toast.error('Something went wrong!')
        },
    })
    const deleteAddressFromCart = useMutation({
        mutationFn: deleteAddressFromCartApi,
        onError: () => {
            toast.error('Something went wrong!')
        },
    })

    const { data: countries } = useQuery({
        queryKey: ['countries'],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<Response<CountryType[]>> => {
            const response = await fetchWithAuth(
                '/v1/locations/countries/in-address'
            )
            return await response.json()
        },
    })
    const { data: states, mutate: getStates } = useMutation({
        mutationFn: async (
            countryId: string
        ): Promise<Response<StateType[]>> => {
            const response = await fetchWithAuth(
                `/v1/locations/states/in-address?countryId=${countryId}`
            )
            return await response.json()
        },
    })
    const { data: cities, mutate: getCities } = useMutation({
        mutationFn: async (stateId: string): Promise<Response<CityType[]>> => {
            const response = await fetchWithAuth(
                `/v1/locations/cities/in-address?stateId=${stateId}`
            )
            return await response.json()
        },
    })

    const getAddressWithLocation = useMutation({
        mutationFn: getAddressWithLocationApi,
        onSuccess: (data) => {
            if (data?.success) {
                toast.success(data?.snackbar?.message)
            } else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    return {
        newAddress,
        countries:
            countries?.result?.filter(
                (country) =>
                    country?.countryCode === 'AFN' ||
                    country?.countryCode === 'AF'
            ) ?? [],

        states,
        getStates,
        getCities,
        cities,
        addresses,
        isAddressesPending,
        getAddressWithLocation,
        deleteAddress,
        updateAddress,
        refetch,
        defaultAddress,
        deleteAddressFromCart,
    }
}
