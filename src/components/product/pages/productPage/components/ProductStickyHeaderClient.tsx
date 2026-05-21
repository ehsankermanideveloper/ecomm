'use client'

import { FC, use } from 'react'
import Image from 'next/image'

import useReviewRating from '@/hooks/useReviewRating'
import ReviewCount from '@/components/product/reviewCount'
import ButtonAddToCart from '@/components/buttons/addToCart'
import ShowPrice from '@/components/showPrice'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl';

interface IProps {
    isVisible: boolean
    productSSR: GetProductBySlugResult
}

const ProductStickyHeaderClient: FC<IProps> = ({ isVisible, productSSR }) => {
    const t=useTranslations()
    const { selectedInstance } = useProductData()
    const product = productSSR?.product
    const data = useReviewRating(selectedInstance?.slug || '')

    const selectedInstanceSSR = productSSR?.suggestedProductInstances?.filter(
        (item) => item?.id === selectedInstance?.id
    )?.[0]

    return (
        <section
            className={`${isVisible ? 'sticky top-20 opacity-100' : 'hidden opacity-0'} left-0 right-0 top-0 z-50 flex items-center justify-center bg-primary-100 px-16 py-3 transition-opacity duration-300`}
        >
            <div className="flex w-full max-w-[82rem] items-center justify-between">
                <div className="flex items-center gap-4">
                    <Image
                        loading="lazy"
                        className="h-[64px] w-[64px] rounded-lg border border-grayscale-200 bg-[#F2F2F2]"
                        src={
                            selectedInstanceSSR?.gallery?.[0]?.file?.link ||
                            '/images/placeholder.png'
                        }
                        alt={
                            selectedInstanceSSR?.gallery?.[0]?.file?.altText ||
                            selectedInstanceSSR?.name ||
                            ''
                        }
                        width={64}
                        height={64}
                    />

                    <div className="flex flex-col gap-1">
                        <Link
                            //@ts-ignore
                            href={`/brand/${product?.brand?.slug}`}
                            className="text-xs font-semibold text-warning-600 underline"
                        >
                            {product?.brand?.title}
                        </Link>
                        <span className="text-base font-semibold text-grayscale-950 font-yakanEnNum">
                            {`${product?.name}  ${t('code')} ${product?.code}`}
                        </span>
                        <ReviewCount
                            rate={Number(data?.result?.avg ?? 0)}
                            number={data?.result?.total ?? 0}
                            sizeStar={16}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-8">
                    <ShowPrice
                        price={selectedInstance?.formattedPrice}
                        className="text-xl font-bold text-grayscale-950"
                    />
                    <ButtonAddToCart
                        className=""
                        showOutOfStuckText={
                            !(
                                productSSR?.suggestedProductInstances?.[0]
                                    ?.amount > 0
                            )
                        }
                    />
                </div>
            </div>
        </section>
    )
}

export default ProductStickyHeaderClient
