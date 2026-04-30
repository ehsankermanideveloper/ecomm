import { ShowFieldValue } from '@/app/[locale]/dashboard/order/_components'
import { CartData } from '@/redux/cart/cartSlice'
import { ShoppingBag, TicketDiscount } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface DiscountPriveiwProps extends CartData {}
const DiscountPriveiw: FC<DiscountPriveiwProps> = ({
    discountCode,
    summary,
}) => {
    const t = useTranslations()
    const total = summary?.total
    const discountPrice = discountCode?.discount?.value
        ? Number(summary?.discount?.fixed?.value) -
          Number(discountCode?.discount?.value)
        : (summary?.discount?.fixed?.value as number)
    const symbol = total?.fixed?.currency?.symbol
    return (
        <div className="w-full space-y-2 text-sm">
            <p className="font-semibold text-grayscale-600">
                {t('order-discount')}
            </p>

            <div className="space-y-2 ps-4 text-sm font-normal text-grayscale-950">
                {(discountPrice as number) > 0 && (
                    <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1">
                            <ShoppingBag size={20} /> {t('discount-in-price')}
                        </span>
                        <span className="font-semibold">
                            {!discountPrice ? (
                                t('discount-no')
                            ) : (
                                <ShowFieldValue
                                    fieldValue={
                                        discountPrice != 0 ? (
                                            <div className="flex gap-1 text-sm font-semibold">
                                                <span>{symbol}</span>
                                                <span>
                                                    {
                                                        -Number(
                                                            discountPrice || 0
                                                        ).toLocaleString()
                                                    }
                                                </span>
                                            </div>
                                        ) : (
                                            0
                                        )
                                    }
                                />
                            )}
                        </span>
                    </div>
                )}

                {discountCode && (
                    <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1">
                            <TicketDiscount size={20} />
                            {discountCode?.code}
                        </span>
                        <span className="font-semibold">
                            {discountCode?.discount?.value === 0 ? (
                                t('discount-no')
                            ) : (
                                <div
                                    className="flex items-center gap-1"
                                    dir="ltr"
                                >
                                    - <span>{symbol}</span>
                                    <span>{discountCode?.discount?.value}</span>
                                </div>
                            )}
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

export default DiscountPriveiw
