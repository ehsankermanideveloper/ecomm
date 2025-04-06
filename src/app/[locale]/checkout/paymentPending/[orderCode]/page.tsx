'use client'
import { useParams } from 'next/navigation'

import PaymentPending from '@/components/checkout/paymentPending'
import { SkeletonCard } from '@/components/loading/skeleton'
import AuthLayout from '@/layout/AuthLayout'
import Header from '@/components/headers/header'
import { Suspense } from 'react'

export default function page() {
    const { orderCode } = useParams()
    //     const t = useTranslations()
    //     const { setLoading } = useLoading()
    //     const [showPaymentConformationForm, setShowPaymentConformationForm] =
    //         useState<boolean>(false)

    //     const { data, isLoading } = useOrderPaymentContent(orderCode as string)
    //     const { result } = useOrderDetails(orderCode as string)

    //     useEffect(() => {
    //         setLoading(isLoading)
    //     }, [isLoading])

    //     const ShowBankTransferStructure = () => {
    //         return (
    //             <div className="-mt-6 flex max-w-lg flex-col justify-start gap-4">
    //                 <div className="flex aspect-square w-12 items-center justify-center rounded-full bg-primary-100">
    //                     <ShoppingCart className="h-8 w-8 rounded-full bg-primary-200 p-1 text-primary-600" />
    //                 </div>
    //                 <div className="flex flex-col items-start justify-start gap-0 text-lg font-semibold text-grayscale-950">
    //                     {t('order-pending-payment')}
    //                     <span className="text-sm text-grayscale-700">
    //                         {t('order')}{' '}
    //                         <span className="text-primary-600 underline">
    //                             #{orderCode}
    //                         </span>{' '}
    //                         {t('payment-confirmation')}
    //                     </span>
    //                 </div>
    //                 <div className="flex flex-row flex-wrap items-center justify-start gap-1 text-lg font-semibold leading-6 text-grayscale-950">
    //                     {`1 . Please transfer the total amount of `}
    //                     <ShowPrice
    //                         className="w-fit"
    //                         price={{ fixed: result?.cart?.invoice?.total?.fixed }}
    //                     />
    //                     {`to the following bank account:`}
    //                 </div>

    //                 <section className="flex flex-col gap-2 rounded-2xl bg-grayscale-50 p-4">
    //                     <ShowFieldValue
    //                         fieldTitle="Account Name : "
    //                         fieldValue="BSLA Sales Account Holder"
    //                     />
    //                     <ShowFieldValue
    //                         fieldTitle="Account Number :"
    //                         fieldValue="2123154984765141321"
    //                     />
    //                     <ShowFieldValue
    //                         fieldTitle="Bank Name :"
    //                         fieldValue="Afghanistan International Bank (AIB)"
    //                     />
    //                     <ShowFieldValue
    //                         fieldTitle="IBAN :"
    //                         fieldValue="56431321546"
    //                     />
    //                     <ShowFieldValue
    //                         fieldTitle="SWIFT/BIC:"
    //                         fieldValue="AIBSWIFT"
    //                     />
    //                 </section>
    //                 <div className="inline text-lg font-semibold leading-6 text-grayscale-950">
    //                     {`2 . Please include your order number (#${orderCode}) as the payment
    // reference to ensure we can match your payment to your order.`}
    //                 </div>
    //                 <div className="h-[1px] w-full bg-grayscale-300" />
    //                 <div className="inline text-lg leading-6 text-grayscale-700">
    //                     <strong className="text-grayscale-950">Attention:</strong>{' '}
    //                     After you have made the transfer, please send us the
    //                     transfer details and a copy of the transfer slip through the
    //                     form on the right to process your order.
    //                 </div>
    //                 <div className="flex flex-row items-center justify-start gap-3">
    //                     <Link
    //                         href={`/${locale}/dashboard/order/1/details/${result?.orderCode}`}
    //                     >
    //                         <Button variant="outline">View Order Details</Button>
    //                     </Link>
    //                     <Button
    //                         variant="default"
    //                         onClick={() => setShowPaymentConformationForm(true)}
    //                     >
    //                         Submit Bank Receipt
    //                     </Button>
    //                 </div>
    //             </div>
    //         )
    //     }

    return (
        <div className="bg-grayscale-50">
            <Suspense fallback={<SkeletonCard />}>
                <AuthLayout>
                    <Header mobile mobileMenu />
                    {/* <AuthLayout>
                <Modal2
                    component={
                        showPaymentConformationForm ? (
                            <BankPaymentConfirmation
                                className="-mt-6"
                                orderDate={result?.createdAt}
                                handleClose={() => {}}
                                orderCode={orderCode as string}
                            />
                        ) : (
                            ShowBankTransferStructure
                        )
                    }
                    // open
                    trigger=""
                    modalName={''}
                    className="h-fit max-h-[90%] max-w-fit"
                />
            </AuthLayout> */}
                    <PaymentPending orderCode={orderCode as string} />
                </AuthLayout>
            </Suspense>
        </div>
    )
}
