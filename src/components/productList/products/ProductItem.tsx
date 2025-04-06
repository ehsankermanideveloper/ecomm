import ColorBullets from '@/components/color__bullets'
import { Link } from '@/navigation'
import type { FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { Star1, TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { ProductPLP } from '@/queries/productList/getProductList'

interface ProductItemProps {
    product: ProductPLP
    locale: string
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const ProductItem: FC<ProductItemProps> = ({
    product,
    className,
    direction = 'horizontal',
}) => {
    const {
        review,
        colorOptions,
        gallery,
        formattedPrice,
        productId,
        slug,
        title,
        productName,
        productModel,
    } = product

    const t = useTranslations()

    return (
        <Link
            // @ts-expect-error
            href={`/product/${productId}/${slug}`}
            className={cn(
                'grid grid-cols-12 gap-4 rounded-md border-[1px] border-gray-300 hover:shadow-sm',
                className
            )}
        >
            <div
                className={cn(
                    'relative block h-fit w-full overflow-hidden rounded-md bg-[#fff]',
                    direction == 'horizontal'
                        ? 'col-span-12 rounded-b-none'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <Image
                    src={`${gallery[0]?.url}&x-oss-process=image%2Fresize&h_=250&w_=250` }
                    width={230}
                    priority={false}
                    height={230}
                    alt=""
                    className="m-auto aspect-square h-[320px] w-[320px] p-5"
                />

                {/* <ColorBullets colors={colorOptions} /> */}
            </div>

            <div
                className={cn(
                    'col-span-6 flex flex-col gap-6 p-3',
                    direction == 'horizontal' ? 'col-span-12' : 'col-span-6'
                )}
            >
                <section>
                    <h2 className="line-clamp-2 flex min-h-12 max-w-[80%] flex-col flex-wrap text-start text-xs font-medium text-grayscale-950 lg:text-base">
                        {productName}
                    </h2>
                    <span className="line-clamp-1 text-sm font-normal text-grayscale-500">
                        {title}
                    </span>
                </section>
                <div className="flex flex-col justify-start sm:flex-row sm:justify-between">
                    <div className="flex flex-col items-end justify-center">
                        <div className="flex flex-row items-center gap-1.5 text-xs font-bold">
                            {review?.count && review?.count == 0 ? (
                                <>
                                    <Star1 color="#FFC700" size="1rem" />{' '}
                                    <span className="text-black">
                                        {review?.avg}
                                    </span>{' '}
                                    <span className="text-[#847379]">
                                        ({review?.count} {t('reviews')})
                                    </span>
                                </>
                            ) : (
                                <div />
                            )}
                        </div>
                        <div className=" flex h-6">
                            <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                                <TruckFast size="1.125rem" />
                                {t('Free-Shipping')}
                            </div>
                        </div>
                    </div>
                    <ShowPrice
                        price={formattedPrice}
                        className={cn(
                            'font-bold text-grayscale-700',
                            formattedPrice?.max?.value ? 'text-xl' : 'text-sm'
                        )}
                    />
                </div>
            </div>
        </Link>
    )
}
export default ProductItem
