'use client'
import OrderSummaryView from '@/components/checkout/cart/OrderSummaryView'
import Modal2 from '@/components/modals/modal2'
import { ReceiptDiscount } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import type { FC } from 'react'

interface OrderReceiptProps {}

const OrderReceipt: FC<OrderReceiptProps> = ({}) => {
    const t = useTranslations()
    const { code } = useParams()
    const handlePrint = () => {
        window.print()
    }
    return (
        <>
            <div className="ms-auto flex items-center gap-2 font-medium text-[#3570DB]">
                <ReceiptDiscount size="1.25rem" variant="Outline" />
                <Modal2
                    trigger={
                        <button type="button" className="underline">
                            {t('receipt-download')}
                        </button>
                    }
                    component={
                        <div className="relative h-full overflow-y-auto px-4 print:block">
                            <OrderSummaryView orderCode={code as string} />

                            <div className="absolute bottom-0 left-0 right-0 z-10 mt-4 flex w-full items-center justify-start gap-2 bg-white px-5 pt-3">
                                <button
                                    type="button"
                                    className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white"
                                    onClick={handlePrint}
                                >
                                    {t('print-receipt')}
                                </button>
                                <button
                                    type="button"
                                    className="rounded-lg bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600"
                                >
                                    {t('cancel')}
                                </button>
                            </div>
                        </div>
                    }
                    className="h-[90vh] max-w-2xl px-0"
                />
            </div>
        </>
    )
}
export default OrderReceipt
