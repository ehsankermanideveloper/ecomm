'use client'

import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import Stripe from 'stripe'

const sk = process.env.NEXT_PUBLIC_stripe_sk

const stripe = new Stripe(sk ?? '')

const checkStripeStatus = async (): Promise<boolean> => {
    try {
        const account = await stripe.accounts.retrieve()
        console.log('Stripe account is active:', account.id)
        return true
    } catch (error) {
        console.error('Stripe connection failed:', error)
        return false
    }
}

export const useCheckStripe = () => {
    return useQuery({ queryKey: ['checkStripe'], queryFn: checkStripeStatus })
}
