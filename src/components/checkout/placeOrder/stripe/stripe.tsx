'use client'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useEffect, type FC } from 'react'
import CheckoutForm from './CechoutForm'
import ContainerPrimary from '@/components/containers/primary'
import useLoading from '@/hooks/useLoading'

interface StripeProps {
    clientSecret: string
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_stripe_pk || '')

const Stripe: FC<StripeProps> = ({ clientSecret }) => {
    const { setLoading } = useLoading()
    useEffect(() => {
        setLoading(false)
    }, [])
    const options = {
        layout: {
            type: 'tabs',
            defaultCollapsed: false,
        },
        confirm: {},
        clientSecret,
    }
   
    return (
        <ContainerPrimary>
            <Elements stripe={stripePromise} options={options}>
                <CheckoutForm />
            </Elements>
        </ContainerPrimary>
    )
}
export default Stripe
