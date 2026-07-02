'use client'

import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import Star from '@/components/icons/star'
import Image from '@/components/image'
import ProductDetailsCard from '@/components/productList/products/ProductDetailsCard'
import ShowCities from '@/components/productList/products/ShowCities'
import ShowPrice from '@/components/showPrice'
import { useRouter } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'
import { Picture } from './Picture'
import { Title } from './Title'
import { VariantColor } from './VariantColor'

type Props = ProductPLP & { version?: 'v1.1' | 'v1' }

export default function CardProduct({
    cities,
    gallery,
    colorOptions,
    formattedPrice,
    review,
    version,
    activeStoreCount,
    storeName,
    slug,
    productName,
    productCode,

    title,
}: Props) {
    const router = useRouter()
    const href = {
        pathname: '/product/[slug]' as const,
        params: { slug },
    }

    const navigateToProduct = () => {
        router.push(href)
    }

    const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            navigateToProduct()
        }
    }

    const t = useTranslations()
    if (version === 'v1.1') {
        return (
            <article
                className="relative flex h-full cursor-pointer flex-col gap-4"
                tabIndex={0}
                onClick={navigateToProduct}
                onKeyDown={handleCardKeyDown}
            >
               
                <Picture
                    src={
                        gallery?.[0]?.url
                            ? gallery?.[0]?.url +
                              '&x-oss-process=image%2Fresize&h_=250&w_=250'
                            : ''
                    }
                    alt=""
                    caption={productName}
                    className="max-w-80 bg-[#F2F2F2]"
                >
                     <ButtonFavorite
                    slug={slug}
                    place="card"
                    style={1}
                    className="absolute bottom-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white p-0 max-lg:start-2 lg:end-3 lg:top-3 lg:h-11 lg:w-11 [&_svg]:w-5 [&_svg]:text-grayscale-950"
                />
                    <VariantColor colors={colorOptions || []} />
                </Picture>
                <div className="flex flex-1 flex-col gap-2">
                    <Title
                        title={`${productName} ${t('code')}  ${productCode}`}
                        className="max-w-max truncate"
                    />
                    <ShowCities
                        activeStoreCount={activeStoreCount}
                        storeName={storeName}
                        cities={cities ?? []}
                    />

                    <div className="flex flex-row items-center gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-normal text-grayscale-950 md:text-sm">
                            <Star
                                color="#F36C21"
                                stroke="#F2581C"
                                size="1rem"
                                type="outline-2"
                            />
                            {review?.avg}
                        </div>
                        {/* {Number(review?.count) > 0 && (
                            <span className="text-xs font-normal text-grayscale-700 md:text-sm">
                                ({review?.count} {t('review')})
                            </span>
                        )} */}
                    </div>

                    <ShowPrice price={formattedPrice as FormattedPrice} />
                </div>
            </article>
        )
    }
    return (
        <article
            className="grid w-full grid-cols-12 gap-3 rounded-md border-[1px] border-gray-300 p-5 hover:shadow-2xl"
            tabIndex={0}
            onClick={navigateToProduct}
            onKeyDown={handleCardKeyDown}
        >
            <figure className="col-span-12 m-0 max-w-64 overflow-hidden rounded-2xl lg:w-full">
                <Image
                    src={
                        gallery?.[0]?.url
                            ? gallery?.[0]?.url +
                              '&x-oss-process=image%2Fresize&h_=250&w_=250'
                            : ''
                    }
                    alt=""
                    priority={false}
                    width={360}
                    height={360}
                    h_={360}
                    w_={360}
                    className="w-ful aspect-square object-cover"
                />
                <ColorBullets colors={colorOptions || []} />
                <figcaption className="sr-only">{productName}</figcaption>
            </figure>

            <ProductDetailsCard
                activeStoreCount={activeStoreCount ?? 0}
                storeName={storeName || ''}
                cities={cities}
                direction="horizontal"
                formattedPrice={formattedPrice}
                review={review}
                title={`${productName} ${t('code')}  ${productCode}`}
            />
        </article>
    )
}
