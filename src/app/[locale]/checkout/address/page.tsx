import AddressPage from '@/components/checkout/address'
import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PageTitle from '@/components/checkout/pageTitle'
import HeaderWithBackBtn from '@/components/header/HeaderWithBackBtn'

export default function Address(props) {
    const { locale } = props?.params

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/${locale}/cart`}
                title="Delivery and Shipping"
            />
            <PageTitle title="Address" />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <AddressPage className="w-full" />
                <OrderSummary
                    url={`/${locale}/checkout/payment`}
                    className="relative mx-auto max-w-[430px] lg:sticky lg:top-0"
                />
            </div>
        </div>
    )
}
