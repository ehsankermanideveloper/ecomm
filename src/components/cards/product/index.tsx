import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import ProductDetailsCard from '@/components/productList/products/ProductDetailsCard'
import ShowPrice from '@/components/showPrice'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { Picture } from './Picture'
import { RateReview } from './RateReview'
import { Title } from './Title'
import { VariantColor } from './VariantColor'
import ShowCities from '@/components/productList/products/ShowCities'
import { FormattedPrice } from '@/queries/types'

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
    productCode,
    title,
}: Props) {
    if (version === 'v1.1') {
        return (
            <Link
                href={{
                    pathname: '/product/[slug]',
                    params: { slug },
                }}
                className="flex h-full flex-col gap-4"
            >
                <Picture
                    src={
                        gallery?.[0]?.url
                            ? gallery?.[0]?.url +
                              '&x-oss-process=image%2Fresize&h_=250&w_=250'
                            : ''
                    }
                    alt=""
                    className="max-w-80 bg-[#F2F2F2]"
                >
                    <VariantColor colors={colorOptions || []} />
                    <ButtonFavorite
                        slug={slug}
                        place="card"
                        style={1}
                        className="absolute bottom-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white p-0 max-lg:start-2 lg:end-3 lg:top-3 lg:h-11 lg:w-11 [&_svg]:w-5 [&_svg]:text-grayscale-950"
                    />
                </Picture>
                <div className="flex flex-1 flex-col gap-2">
                    <Title title={`${productName} کد ${productCode}`} className="max-w-max truncate" />
                    <ShowCities cities={cities ?? []} />

                    <RateReview
                        className="mt-auto max-md:hidden"
                        rate={review?.avg}
                        reviewCount={review?.count}
                    />

                    <ShowPrice price={formattedPrice as FormattedPrice} />
                </div>
            </Link>
        )
    }
    return (
        <Link
            href={{
                pathname: '/product/[slug]',
                params: { slug },
            }}
            className="grid w-full grid-cols-12 gap-3 rounded-md border-[1px] border-gray-300 p-5 hover:shadow-2xl"
        >
            <div className="col-span-12 max-w-64 overflow-hidden rounded-2xl lg:w-full">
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
            </div>

            <ProductDetailsCard
                cities={cities}
                direction="horizontal"
                formattedPrice={formattedPrice}
                review={review}
                title={`${productName} کد ${productCode}`}
            />
        </Link>
    )
}
