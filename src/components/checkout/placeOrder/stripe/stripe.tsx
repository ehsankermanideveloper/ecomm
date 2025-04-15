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

const stripePromise = loadStripe(
    'pk_test_51RDfbWQh5iUjmtyV5UFuaU4EvbZ993ZrIMGelBbJLhEfBYIF9iEIVjgiAdB8UD3Dt4lilKA9Kf18yNsjns4JPjae00M9tt4F7o'
)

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
