'use client'
import OrderSummaryView from '@/components/checkout/cart/OrderSummaryView'
import Modal2 from '@/components/modals/modal2'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { ReceiptDiscount } from 'iconsax-react'
import Cookies from 'js-cookie'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useRef, useState, type FC } from 'react'
import { useReactToPrint } from 'react-to-print'

interface OrderReceiptProps {}

const OrderReceipt: FC<OrderReceiptProps> = ({}) => {
    const { isDesktop } = useResponsive()

    const t = useTranslations()
    const dir = useDir()
    const { code, locale } = useParams()
    const contentRef = useRef<HTMLDivElement>(null)
    const reactToPrintFn = useReactToPrint({ contentRef })
    const [closeModal, setCloseModal] = useState<boolean>(false)

    const handlePrint = () => {
        if (contentRef.current) reactToPrintFn()
    }

    const Modal = () => (
        <Modal2
            open={closeModal}
            trigger={
                <button
                    type="button"
                    className="underline"
                    onClick={() => {
                        setCloseModal(true)
                    }}
                >
                    {t('get-order-receipt')}
                </button>
            }
            component={
                <div
                    ref={contentRef}
                    dir={dir}
                    className="relative z-20 h-full overflow-y-auto px-4 print:mx-auto print:block print:h-auto print:max-w-xl print:overflow-auto print:p-6"
                >
                    <div className="hidden text-clip py-2 text-center print:block">
                        <h2 className="text-xl">{t('websiteName')}</h2>
                        <a
                            href="https://4sough.com"
                            className="text-primary-600 underline"
                        >
                            https://4sough.com
                        </a>
                    </div>
                    <OrderSummaryView orderCode={code as string} />

                    <div className="sticky bottom-0 left-0 right-0 z-10 mt-4 flex w-full items-center justify-start gap-2 bg-white px-5 pt-3 print:hidden">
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
                            onClick={() => setCloseModal(false)}
                        >
                            {t('cancel')}
                        </button>
                    </div>
                </div>
            }
            className="max-h-[90vh] max-w-2xl px-0"
        />
    )

    return (
        <>
            <div className="ms-auto flex items-center gap-2 font-medium text-primary-600">
                <ReceiptDiscount size="1.25rem" variant="Outline" />
                {isDesktop ? (
                    <Modal />
                ) : (
                    <button
                        type="button"
                        className="underline"
                        onClick={() => {
                            const url =
                                window.location.origin +
                                `/${locale}/print?accessToken=${Cookies.get('accessToken')}&refreshToken=${Cookies.get('refreshToken')}&code=${code}`
                            window.open(url, '_blank')
                        }}
                    >
                        {t('get-order-receipt')}
                    </button>
                )}
            </div>
        </>
    )
}
export default OrderReceipt
