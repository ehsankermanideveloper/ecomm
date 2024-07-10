import { cn } from '@/lib/utils'
import type { FC } from 'react'
import PageTitle from '../pageTitle'
import SelectPayment from './components/selectPayment'
import AddGiftCard from './components/addGiftCard'
import AddDiscount from './components/addDiscount'

interface PaymentPageProps {
    className?: string
}

const PaymentPage: FC<PaymentPageProps> = ({ className }) => {
    return (
        <div className={cn('flex flex-col gap-5', className)}>
            <PageTitle title="Payment Method" />
            <SelectPayment />
            <AddGiftCard />
            <AddDiscount />
        </div>
    )
}
export default PaymentPage
