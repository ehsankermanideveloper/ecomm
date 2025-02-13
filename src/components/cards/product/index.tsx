import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import ReviewCount from '@/components/product/reviewCount'
import ShowPrice from '@/components/showPrice'
import TruncateText from '@/components/truncateText'
import { type CardProduct } from './type'
import { ProductPLP } from '@/queries/productList/getProductList'

export default function CardProduct({
    gallery,
    colorOptions,
    formattedPrice,
    review,
    title,
}: ProductPLP) {
    return (
        <div className="flex w-full flex-1 flex-col gap-3 rounded-md shadow-xs ">
            <div className="relative max-w-64 overflow-hidden rounded-2xl lg:w-full">
                <Image
                    src={gallery?.[0]?.url || ''}
                    alt=""
                    priority={false}
                    width={360}
                    height={360}
                    className="aspect-square w-full"
                />
                <ColorBullets colors={colorOptions || []} />
            </div>

            <p className="font-medium text-grayscale-950 lg:text-base">
                <TruncateText text={title || ''} maxLength={50} />
            </p>

            <div className="mt-auto">
                <div className="h-12 w-full">
                    <ReviewCount
                        className="h-12"
                        number={review?.count ?? 0}
                        rate={review?.avg ?? 0}
                    />
                </div>

                <div className="flex w-full flex-row items-center justify-end gap-1.5 p-2 text-xl font-bold text-[#40C792]">
                    <ShowPrice
                        price={formattedPrice}
                        className="text-grayscale-700"
                    />
                </div>
                <div className="mt-2 flex items-center gap-5">
                    {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size="1.125rem" />
                        Free Shipping
                    </div> */}

                    {/* {discount && <BadgeOffer discount={discount} />} */}
                </div>
            </div>
        </div>
    )
}
