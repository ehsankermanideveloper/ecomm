import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import PriceOffer from '@/components/prices/offer'
import ReviewCount from '@/components/product/reviewCount'
import TruncateText from '@/components/truncateText'
import BadgeOffer from '@/components/ui/Badge.offer'
import { type CardProduct } from './type'
import { useTranslations } from 'next-intl'

type Props = { params: { locale: string } } & CardProduct

export default function CardProduct({
    image,
    colors,
    title,
    currency,
    price,
    discount,
    review,
}: Props) {
    const t = useTranslations()

    return (
        <div className="flex w-full flex-1 flex-col gap-3">
            <div className="relative max-w-64 overflow-hidden rounded-2xl lg:w-full">
                <Image
                    src={image}
                    alt=""
                    width={360}
                    height={360}
                    className="aspect-square w-full"
                />
                <ColorBullets {...{ colors }} />
            </div>
            <div className="flex items-start gap-1.5 text-2xl font-bold text-[#40C792]">
                {price?.fixed ? (
                    <div className="flex items-start gap-2">
                        <p
                            className={`truncate text-lg font-bold ${discount ? 'text-[#52C96C]' : 'text-black'} lg:text-2xl`}
                        >
                            {price?.fixed?.currency?.symbol && t('now')}{' '}
                            {price?.fixed?.currency?.symbol}
                            {price?.fixed?.value}
                        </p>
                        {discount && (
                            <PriceOffer
                                price={price?.min?.value}
                                currency={price?.min?.currency?.symbol}
                                discount={discount}
                            />
                        )}
                    </div>
                ) : (
                    <div className="text-lg font-bold text-black lg:text-2xl">
                        {t('from')} {price?.min?.currency?.symbol}
                        {price?.min?.value} - {price?.max?.currency?.symbol}
                        {price?.max?.value}
                    </div>
                )}
            </div>

            <p className="font-medium text-[#666465] lg:text-lg">
                <TruncateText text={title} maxLength={50} />
            </p>

            <div className="mt-auto">
                <ReviewCount number={review?.count} rate={review?.avg} />

                <div className="mt-2 flex items-center gap-5">
                    {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size="1.125rem" />
                        Free Shipping
                    </div> */}

                    {discount && <BadgeOffer discount={discount} />}
                </div>
            </div>
        </div>
    )
}
