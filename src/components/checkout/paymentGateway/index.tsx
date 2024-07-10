import type { FC } from 'react'
import PageTitle from '../pageTitle'
import { cn } from '@/lib/utils'
import SelectCard from './components/selectCard'
import UnitedStates from './components/gatewayForms/UnitedStates'
import PrivacyPolice from './components/privacyPolice'

interface PaymentGatewayProps {
    className?: string
}

const PaymentGateway: FC<PaymentGatewayProps> = ({ className }) => {
    return (
        <div className={cn('flex flex-col gap-9', className)}>
            <PageTitle title="Payment Gateway" />
            <SelectCard />
            <UnitedStates />
            <PrivacyPolice />
        </div>
    )
}
export default PaymentGateway
