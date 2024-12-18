'use client'
import PageTitle from '@/components/checkout/pageTitle'
import ContainerPrimary from '@/components/containers/primary'
import { ShoppingCart } from 'iconsax-react'
import { useParams } from 'next/navigation'

import BankPaymentConfirmation from '@/components/checkout/paymentPending/BankPaymentConfirmation'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useOrderPaymentContent from '@/queries/bankTransfer/useOrderPaymentContent'
import { useEffect } from 'react'
import useLoading from '@/hooks/useLoading'
import AuthLayout from '@/layout/AuthLayout'

export default function page() {
    const { orderCode } = useParams()
    const { setLoading } = useLoading()

    const { data, isLoading } = useOrderPaymentContent(orderCode as string)

    useEffect(() => {
        setLoading(isLoading)
    }, [isLoading])

    return (
        <AuthLayout>
            <ContainerPrimary>
                <PageTitle title="Order Pending Payment" />
                <div className="items-start justify-between gap-10 pb-10 lg:flex">
                    <div className="flex max-w-xl flex-col items-start gap-5 py-10">
                        <div className="flex aspect-square w-24 items-center justify-center rounded-full bg-primary-50">
                            <div className="flex aspect-square w-14 items-center justify-center rounded-full bg-primary-500">
                                <ShoppingCart
                                    size={32}
                                    className="text-white"
                                />
                            </div>
                        </div>
                        <p className="text-3xl font-semibold text-base-black">
                            Order{' '}
                            <span className="text-primary-600">
                                #{orderCode}
                            </span>{' '}
                            is Received and Awaiting Payment Confirmation
                        </p>
                        <ul className="list-inside list-decimal text-lg font-semibold text-grayscale-950">
                            <li>
                                Please transfer the total amount of [
                                {
                                    data?.result?.totalPrice?.fixed?.currency
                                        ?.symbol
                                }
                                {data?.result?.totalPrice?.fixed?.value}] to the
                                following bank account:
                                <div
                                    className="pl-5"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            data?.result?.description?.html ||
                                            '',
                                    }}
                                />
                            </li>

                            <li className="mt-5">
                                Please include your order number (#{orderCode})
                                as the payment reference to ensure we can match
                                your payment to your order.
                            </li>
                        </ul>

                        <hr className="w-full" />

                        <p className="text-lg font-medium text-grayscale-700">
                            <strong className="text-grayscale-950">
                                Note:
                            </strong>{' '}
                            Bank transfers can take 1-3 business days to
                            process. Your order will be processed once we
                            receive confirmation of the payment.
                        </p>

                        <p className="text-lg font-medium text-grayscale-700">
                            <strong className="text-grayscale-950">
                                Notification:
                            </strong>{' '}
                            After you have made the transfer, please send us the
                            transfer details and a copy of the transfer slip
                            below to process your order.
                        </p>
                    </div>

                    <div className="sticky top-10 hidden lg:block">
                        <BankPaymentConfirmation
                            orderCode={orderCode as string}
                            handleClose={() => {}}
                        />
                    </div>

                    <div className="flex justify-center lg:hidden">
                        <Modal2
                            modalName=""
                            trigger={
                                <Button
                                    variant="default"
                                    className="px-10 shadow-sm-light"
                                >
                                    Payment
                                </Button>
                            }
                            component={
                                <BankPaymentConfirmation
                                    {...{
                                        orderCode: orderCode as string,
                                        maxHeightForm: '40vh',
                                        handleClose: () => {},
                                    }}
                                />
                            }
                        />
                    </div>
                </div>
            </ContainerPrimary>
        </AuthLayout>
    )
}
