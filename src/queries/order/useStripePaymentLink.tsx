import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type PaymentLinkType = {
    client_secret: string
}

const getStripeSecretKeyApI = async ({
    orderCode,
}: {
    orderCode: string
}): Promise<Response<PaymentLinkType>> => {
    const response = await fetchWithAuth(`/v1/orders/${orderCode}/payment`, {
        method: 'POST',
    })

    return response.json()
}

export const useStripePaymentLink = () => {
    return useMutation({
        mutationFn: getStripeSecretKeyApI,
        mutationKey: ['stripePaymentLink'],
        onSuccess: (data) => {
            // console.log('Stripe Payment Link Created Successfully:', data)
        },
        onError: (error) => {
            console.error('Error creating Stripe Payment Link:', error)
        },
    })
}
