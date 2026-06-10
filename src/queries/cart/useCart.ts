'use client'

import useLoading from '@/hooks/useLoading'
import { CartData, getCart, selectCart, setCart } from '@/redux/cart/cartSlice'
import { openAddToCartSuccessModal } from '@/redux/modal/modalSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { getCartId, getCartIdFromCookies, newCartId } from './cartId'

export interface CartItem {
    qty: number
    productInstanceId: string
}

export type PartialDataType =
    | {
          paymentMethodId?: string
          shipmentMethodId?: string
          addressId?: string
          address?: {
              countryId?: string
              cityId?: string
              stateId?: string
              postalAddress?: string
              additionalForAddress?: string
              name?: string
              phone?: string
              location?: {
                  latitude: number
                  longitude: number
              }
              postalCode?: string
          }
          saveAddress?: true
          scheduleDate?: string
      }
    | {}

const addToCartAPI = async (
    item: CartItem
): Promise<Response<CartData> | null> => {
    const cartId = await getCartId()

    const response = await fetchWithAuth(`/v2/carts/item/${cartId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

const deleteFromCartAPI = async (
    itemId: string
): Promise<Response<CartData> | null> => {
    const response = await fetchWithAuth(`/v2/carts/item/${itemId}`, {
        method: 'DELETE',
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

const updateCartItemQuantityAPI = async ({
    itemId,
    qty,
}: {
    itemId: string
    qty: number
}): Promise<Response<CartData> | null> => {
    const response = await fetchWithAuth(`/v2/carts/item/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qty }),
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

const clearCartAPI = async (): Promise<Response<CartData>> => {
    const cartId = await getCartId()
    const response = await fetchWithAuth(`/v2/carts/empty/${cartId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
    })
    return response.json()
}

export const mergeCartAPI = async ({
    accessToken,
}: {
    accessToken: string
}): Promise<Response<CartData>> => {
    const cartId = await getCartIdFromCookies()
    const response = await fetchWithAuth(`/v2/carts/merge/${cartId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            authorization: `Bearer ${accessToken}`,
        },
    })
    return response.json()
}

export { getCartAPI } from './cartApi'

export type GetDeliveryDate = {
    success: boolean
    result: {
        available: boolean
        timeStart: number
        timeEnd: number
        date: string
        dayOfMonth: number
        dayOfWeek: string
    }[]
}

export type DiscountCartResult = {
    status?: number
    userId?: string
    countryId?: string
    invoiceId?: string
    discountCodeId?: string
    shipmentMethodId?: string
    address?: {
        userId: string
        countryId: string
        stateId: string
        cityId: string
        postalAddress: string
        additionalForAddress: string
        postalCode: string
        location: {}
        name: string
        label: string
        deliveryDescription: string
        isDefault: boolean
        phone: string
        type: string
        isActive: boolean
    }
    paymentMethodId?: string
    paymentMethodType?: string
    scheduleDate?: string
    addressId?: string
    summary?: {
        subTotal: {}
        discount: {}
        vat: {}
        vatPercent: {}
        shipmentAndHandling: {}
        total: {}
    }
    availableShipmentMethods?: {
        title: string
        description: string
        duration: {
            days: number
            hours: number
        }
        cost: number
        active: boolean
        APIKey: string
        APIKeyName: string
        sendBoxRoute: string
        syncBoxRoute: string
        DeliveryBaseUrl: string
        secretKey: string
        baseUrl: string
        successRoute: string
        failRoute: string
    }[]
    availablePaymentMethods: {
        name: string
        description: string
        active: boolean
        handlerName: string
    }[]
}

export const getDeliveryDateAPI = async (
    shipmentMethodId: string
): Promise<GetDeliveryDate> => {
    const response = await fetchWithAuth(
        `/v2/carts/delivery-options/${shipmentMethodId}`,
        {
            method: 'GET',
        }
    )
    return response.json()
}

const partialAddInfoAPI = async (
    data: PartialDataType
): Promise<Response<CartData> | null> => {
    const cartId = await getCartId()
    const response = await fetchWithAuth(`/v2/carts/info/${cartId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

export type AddRecipientInfoAPIProps = {
    recipient?: {
        isRecipientMyself: boolean
        name: string
        phone: { phonePrefix: string; phoneNumber: string }
    }
    deliveryDescription?: string
}

const addRecipientInfoAPI = async ({
    addressId,
    data,
}: {
    data: AddRecipientInfoAPIProps
    addressId: string
}): Promise<Response<CartData> | null> => {
    const cartId = await getCartId()
    const response = await fetchWithAuth(
        `/v2/carts/${cartId}/addresses/${addressId}`,
        {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        }
    )
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}
const addDiscountCartApi = async ({
    code,
}: {
    code: string
}): Promise<Response<CartData> | null> => {
    const cartId = await getCartId()
    const response = await fetchWithAuth(`/v2/carts/discount-code/${cartId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

const deleteDiscountCartApi = async (): Promise<Response<CartData> | null> => {
    const cartId = await getCartId()
    const response = await fetchWithAuth(`/v2/carts/discount-code/${cartId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

export enum TypeOfPlaceOrder {
    STRIPE = 'STRIPE',
    ON_DELIVERY = 'ON_DELIVERY',
    BANK_TRANSFER = 'BANK_TRANSFER',
    NAQD_PAY = 'NAQD_PAY',
}

export enum PaymentIntentStatusEnum {
    CREATED,
    CREATION_FAILED,
    SUCCEEDED,
    PAYMENT_FAILED,
}

export type GetResponsePlaceOrderDataType = {
    success: boolean
    snackbar: {
        type: string
        message: string
    }
    type: TypeOfPlaceOrder.STRIPE
    orderId: string
    orderCode: string
    data: {
        clientSecret?: string
        orderId: string
        userId: string
        status: PaymentIntentStatusEnum
        amount: number
        currency: string
        error?: Record<string, any>
        paymentUrl?: string
    }
}
type PlaceOrderResponseOffline = {
    snackbar: {
        type: string
        message: string
    }
    success: boolean
    orderId: string
    data: {
        message?: string
        clientSecret?: string
        orderId?: string
        paymentUrl?: string
    }
    type: TypeOfPlaceOrder
    orderCode: string
}

export const placeOrderAPI = async (): Promise<
    GetResponsePlaceOrderDataType | PlaceOrderResponseOffline | null
> => {
    const cartId = await getCartId()
    if (!cartId) return null

    return await fetchWithAuth(`/v2/carts/place-order/${cartId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
    }).then(async (data) => {
        if (
            data.status == 200 ||
            data.status == 400 ||
            data.status == 404 ||
            data.status == 500
        ) {
            await newCartId()
        }
        return data.json()
    })
}

type GetSecretKeyByCartIdAPIResult = {
    client_secret: string
}

export const getSecretKeyByCartIdAPI =
    async (): Promise<Response<GetSecretKeyByCartIdAPIResult> | null> => {
        const cartId = await getCartId()
        const response = await fetchWithAuth(`/v2/carts/${cartId}/payment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        })
            .then(async (data) => {
                if (
                    data.status == 400 ||
                    data.status == 404 ||
                    data.status == 500
                ) {
                    await newCartId()
                }
                return data
            })
            .catch((error) => {
                console.log({ error })
                return null
            })
        if (response) return response.json()
        return null
    }

const acknowledgeChangesAPI = async (
    cartId: string
): Promise<Response<CartData> | null> => {
    const response = await fetchWithAuth(
        `/v2/carts/${cartId}/acknowledge-changes`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        }
    )
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })
    if (response) return response.json()
    return null
}

export const useCartActions = () => {
    const { setLoading } = useLoading()
    const dispatchFunc = useAppDispatch()
    const cartData = useAppSelector(selectCart)

    // const getData = useQuery({
    //     refetchOnMount: false,
    //     refetchOnReconnect: false,
    //     refetchInterval: false,
    //     queryKey: ['cart', locale?.locale],
    //     queryFn: getCartAPI,
    // })

    // useEffect(() => {
    //     if (
    //         getData?.data?.success &&
    //         getData?.data?.result &&
    //         JSON.stringify(getData?.data?.result) !==
    //             JSON.stringify(cartData?.cart)
    //     ) {
    //         dispatchFunc(setCart(getData?.data?.result))
    //     }
    // }, [getData?.data])

    const setCartData = async (cart: CartData) => {
        dispatchFunc(setCart(cart))
    }

    const refetch = () => {
        dispatchFunc(getCart())
    }

    const addToCart = useMutation({
        mutationFn: addToCartAPI,
        onMutate: () => {
            setLoading(true)
        },
        onSuccess: async (data, variables) => {
            if (data?.success && data?.result) {
                dispatchFunc(setCart(data.result))
                // setCartData(data.result)
                dispatchFunc(
                    openAddToCartSuccessModal(variables.productInstanceId)
                )
            } else toast.error(data?.snackbar?.message)
            setLoading(false)
        },
        onError: (error: any) => {
            refetch()
            toast.error('Something went wrong!')
        },
    })

    const deleteItemFromCart = useMutation({
        mutationFn: deleteFromCartAPI,
        onMutate: () => {
            setLoading(true)
        },
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else {
                refetch()
                toast.error(data?.snackbar?.message)
            }
            setLoading(false)
        },
        onError: (error: any) => {
            console.log(error.message)
        },
    })
    const {
        mutate: updateCartItemQuantity,
        isPending: updateCartItemQuantityPending,
    } = useMutation({
        mutationFn: updateCartItemQuantityAPI,
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                console.log('data hello', { data })
                setCartData(data.result)
            } else {
                toast.error(data?.snackbar?.message)
                refetch()
            }
            setLoading(false)
        },
        onError: async (error: Response<any>) => {
            toast.error(error?.snackbar?.message)
        },
    })

    const { mutate: clearCartItems } = useMutation({
        mutationFn: clearCartAPI,
        onMutate: () => {
            setLoading(true)
        },
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else toast.error(data?.snackbar?.message)
            setLoading(false)
        },
        onError: (error: any) => {
            console.log(error.message)
        },
    })

    const { mutate: mergeCartItems } = useMutation({
        mutationFn: mergeCartAPI,
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else {
                toast.error(data?.snackbar?.message)
                refetch()
            }
            setLoading(false)
        },
        onError: (error: any) => {
            console.log(error.message)
        },
    })
    const { mutateAsync: partialAddInfo, isPending: partialAddInfoPending } =
        useMutation({
            mutationFn: async (data: PartialDataType) =>
                await partialAddInfoAPI(data),

            onSuccess: async (data) => {
                if (data?.success && data?.result) {
                    setCartData(data.result)
                } else {
                    toast.error(data?.snackbar?.message)
                    // getData()
                }
                setLoading(false)
            },
            onError: (error: any) => {
                refetch()
                toast.error(error.message)
            },
        })

    const { mutateAsync: getDeliveryDates, data: deliveryDates } = useMutation({
        mutationFn: getDeliveryDateAPI,
        onMutate: () => {
            setLoading(true)
        },
        onSuccess: async (res) => {
            // await getData()
        },
        onError: (error: any) => {
            console.log(error.message)
        },
    })
    const secretKeyByCartId = useMutation({
        mutationFn: async () => await getSecretKeyByCartIdAPI(),
        onMutate: () => {
            setLoading(true)
        },
        onSuccess: async () => {
            // await newCartId()
            setLoading(false)
        },
        onError: (error: any) => {
            setLoading(false)
            refetch()
        },
    })

    const placeOrder = useMutation({
        mutationFn: async () => await placeOrderAPI(),
        onSuccess: async (data) => {
            if (
                data?.success === true &&
                data?.type !== TypeOfPlaceOrder.STRIPE
            )
                await newCartId()

            setLoading(false)
        },
        onMutate: () => {
            setLoading(true)
        },

        onError: (error: any) => {
            setLoading(false)
            refetch()
        },
    })

    const { mutateAsync: addDiscountCart } = useMutation({
        mutationFn: addDiscountCartApi,
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else {
                toast.error(data?.snackbar?.message)
                refetch()
            }
            setLoading(false)
        },
    })
    const { mutateAsync: deleteDiscountCart } = useMutation({
        mutationFn: deleteDiscountCartApi,
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else {
                toast.error(data?.snackbar?.message)
                refetch()
            }
            setLoading(false)
        },
    })

     const acknowledgeChanges = useMutation({
        mutationFn: acknowledgeChangesAPI,
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else {
                toast.error(data?.snackbar?.message)
                refetch()
            }
            setLoading(false)
        },
        onError: () => {
            refetch()
            setLoading(false)
        },
    })

    const addRecipientInfo = useMutation({
        mutationFn: addRecipientInfoAPI,
        onSuccess: async (data) => {
            if (data?.success && data?.result) {
                setCartData(data.result)
            } else {
                toast.error(data?.snackbar?.message)
                refetch()
            }
            setLoading(false)
        },
        onError: () => {
            refetch()
            setLoading(false)
        },
    })

    return {
        getData: refetch,
        addToCart,
        deleteItemFromCart,
        clearCartItems,
        mergeCartItems,
        cart: cartData?.cart,
        updateCartItemQuantity,
        updateCartItemQuantityPending,
        partialAddInfo,
        deliveryDates,
        getDeliveryDates,
        placeOrder,
        refetch,
        addDiscountCart,
        deleteDiscountCart,
        partialAddInfoPending,
        secretKeyByCartId,
        setCartData,
        acknowledgeChanges,
        addRecipientInfo,
        loading:cartData?.isLoading
    }
}
