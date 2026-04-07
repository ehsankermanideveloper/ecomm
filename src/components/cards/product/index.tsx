'use client'

import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import ProductDetailsCard from '@/components/productList/products/ProductDetailsCard'
import ShowPrice from '@/components/showPrice'
import { useRouter } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { Picture } from './Picture'
import { RateReview } from './RateReview'
import { Title } from './Title'
import { VariantColor } from './VariantColor'
import ShowCities from '@/components/productList/products/ShowCities'

type Props = ProductPLP & { version?: 'v1.1' | 'v1' }

export default function CardProduct({
    cities,
    gallery,
    colorOptions,
    formattedPrice,
    review,
    version,
    slug,
    productName,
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

    if (version === 'v1.1') {
        return (
            <div
                className="relative flex h-full cursor-pointer flex-col gap-4"
                tabIndex={0}
                onClick={navigateToProduct}
                onKeyDown={handleCardKeyDown}
            >
                <ButtonFavorite
                    slug={slug}
                    place="card"
                    style={1}
                    className="absolute bottom-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white p-0 max-lg:start-2 lg:end-3 lg:top-3 lg:h-11 lg:w-11 [&_svg]:w-5 [&_svg]:text-grayscale-950"
                />
                <Picture
                    src={gallery?.[0]?.url || ''}
                    alt=""
                    className="max-w-80 bg-[#F2F2F2]"
                >
                    <VariantColor colors={colorOptions || []} />
                </Picture>
                <div className="flex flex-1 flex-col gap-2">
                    <Title title={productName} className="max-w-max truncate" />
                    <ShowCities cities={cities ?? []} />
                    {/* <Title
                        title={productName}
                        className="mb-auto max-w-max truncate text-xs lg:text-sm"
                    /> */}
                    <RateReview
                        className="max-md:hidden"
                        rate={review?.avg}
                        reviewCount={review?.count}
                    />
                    <ShowPrice price={formattedPrice} />
                </div>
            </div>
        )
    }
    return (
        <div
            className="grid w-full grid-cols-12 gap-3 rounded-md border-[1px] border-gray-300 p-5 hover:shadow-2xl"
            tabIndex={0}
            onClick={navigateToProduct}
            onKeyDown={handleCardKeyDown}
        >
            <div className="col-span-12 max-w-64 overflow-hidden rounded-2xl lg:w-full">
                <Image
                    src={gallery?.[0]?.url || ''}
                    alt=""
                    priority={false}
                    width={360}
                    height={360}
                    h_={360}
                    w_={360}
                    className="w-ful aspect-square object-cover"
                />
                <ColorBullets colors={colorOptions || []} />
            </div>

            <ProductDetailsCard
                cities={cities}
                direction="horizontal"
                formattedPrice={formattedPrice}
                review={review}
                title={productName}
            />
        </div>
    )
}
