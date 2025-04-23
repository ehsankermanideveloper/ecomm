'use client'

import { useQuery } from '@tanstack/react-query'
import Stripe from 'stripe'

const sk = process.env.NEXT_PUBLIC_stripe_sk

const stripe = new Stripe(sk ?? '')

const checkStripeStatus = async (): Promise<boolean> => {
    try {
        const account = await stripe.accounts.retrieve()
        return true
    } catch (error) {
        console.error('Stripe connection failed:', error)
        return false
    }
}

export const useCheckStripe = () => {
    return useQuery({ queryKey: ['checkStripe'], queryFn: checkStripeStatus })
}
