'use client'

import { useState } from 'react'
import Stripe from 'stripe'

const sk = process.env.NEXT_PUBLIC_stripe_sk

const stripe = new Stripe(sk ?? '')

async function checkStripeStatus() {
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
    const [status, setStatus] = useState(false)

    checkStripeStatus().then((res) => setStatus(res))

    return { status }
}
