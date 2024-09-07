import AddressPage from '@/components/checkout/address'
import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PageTitle from '@/components/checkout/pageTitle'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'

export default function Address() {
    return (
        <ContainerPrimary className="relative flex flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/cart`}
                title="Delivery and Shipping"
            />
            <PageTitle title="Address" />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <AddressPage className="w-full" />
                <OrderSummary
                    url={`/checkout/payment`}
                    className="relative mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
                />
            </div>
        </ContainerPrimary>
    )
}
