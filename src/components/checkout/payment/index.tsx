'use client'
import { Button } from '@/components/ui/button'
import useLoading from '@/hooks/useLoading'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link, useRouter } from '@/navigation'
import {
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import { selectCart } from '@/redux/cart/cartSlice'
import { Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import { useSelector } from 'react-redux'
import AddNewAddressBtn from '../address/components/AddNewAddressBtn'
import SelectedAddress from '../address/components/selectedAddress'
import SelectedShippingMethod from '../address/components/selectedShippingMethod'
import OrderSummary from '../cart/OrderSummary'
import PageTitle from '../pageTitle'
import SelectPayment from './components/selectPayment'

interface PaymentPageProps {
    className?: string
}

const PaymentPage: FC<PaymentPageProps> = ({ className }) => {
    const t = useTranslations()
    const { setLoading } = useLoading()
    const translateCheckout = useTranslations('checkoutProduct')
    const { isDesktop } = useResponsive()
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart

    const { push } = useRouter()

    const { getData } = useCartActions()

    const { partialAddInfo } = useCartActions()

    if (cart?.cartItems?.length === 0) push('/cart')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        await placeOrderAPI().then(async (placeOrderData) => {
            await getData()

            if (placeOrderData.type === TypeOfPlaceOrder.STRIPE)
                push(
                    // @ts-expect-error
                    `/checkout/gateway/${placeOrderData.data.clientSecret}/${placeOrderData?.data?.orderId}`
                )

            if (placeOrderData?.type === TypeOfPlaceOrder.ON_DELIVERY) {
                // @ts-expect-error
                push(`/checkout/paymentStatus/${placeOrderData?.orderCode}`)
            }

            if (placeOrderData?.type === TypeOfPlaceOrder.BANK_TRANSFER) {
                // @ts-expect-error
                push(`/checkout/paymentPending/${placeOrderData?.orderCode}`)
            }
            setLoading(false)
        })
    }

    return (
        <form
            className="mt-10 flex w-full flex-col justify-between gap-20 lg:flex-row"
            onSubmit={handleSubmit}
        >
            <div className={cn('flex flex-col gap-5', className)}>
                <div className="flex w-full flex-row items-center justify-between">
                    {isDesktop ? (
                        <PageTitle
                            title={t('address')}
                            backUrl="/checkout/address"
                        />
                    ) : (
                        <PageTitle title={t('address')} />
                    )}
                    <AddNewAddressBtn />
                </div>

                <SelectedAddress />
                <div className="flex flex-row items-center justify-between">
                    <PageTitle title={translateCheckout('delivery-shipping')} />
                    <Link href={'/checkout/address'}>
                        <Button className="flex flex-row justify-start gap-2 bg-primary-50 text-sm text-primary-600">
                            <Refresh size="1.3rem" />
                            Change Shipping Method
                        </Button>
                    </Link>
                </div>
                <SelectedShippingMethod />
                <PageTitle title={t('payment-method')} />
                <SelectPayment
                    availablePaymentMethods={cart?.availablePaymentMethods}
                    selectedPaymentMethodId={cart?.paymentMethodId ?? undefined}
                    onSelect={(paymentMethodId) =>
                        partialAddInfo({ paymentMethodId })
                    }
                />
                {/* <AddGiftCard />
                <AddDiscount /> */}
            </div>
            <OrderSummary
                disabledButton={cart?.paymentMethodId === null}
                url="#"
                submit
                className="mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
            />
        </form>
    )
}
export default PaymentPage
