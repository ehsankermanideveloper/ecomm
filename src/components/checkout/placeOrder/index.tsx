import type { FC } from 'react'
import Stripe from './stripe/stripe'

interface PlaceOrderProps {}

const PlaceOrder: FC<PlaceOrderProps> = ({}) => {
    return <Stripe />
}
export default PlaceOrder
