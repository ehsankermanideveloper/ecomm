import PaymentPage from '@/components/checkout/payment'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'

export default function Payment() {
    return (
        <ContainerPrimary className="relative flex flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/checkout/address`}
                title="Payment Method"
            />
            <PaymentPage className="w-full" />
        </ContainerPrimary>
    )
}
