import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import ProductDetailsCard from '@/components/productList/products/ProductDetailsCard'
import { ProductPLP } from '@/queries/productList/getProductList'
import { Picture } from './Picture'
import { Title } from './Title'
import { RateReview } from './RateReview'
import { Price } from './Price'
import { VariantColor } from './VariantColor'
import ButtonFavorite from '@/components/buttons/favorite'
import { Link } from '@/navigation'

type Props = ProductPLP & { version?: 'v1.1' | 'v1' }

export default function CardProduct({
    gallery,
    colorOptions,
    formattedPrice,
    review,
    title,
    version,
    slug,
    productId,
    productInstanceIds,
}: Props) {
    if (version === 'v1.1') {
        return (
            <div className="relative">
                <ButtonFavorite
                    productInstanceSlug={slug || ''}
                    productId={productId || ''}
                    productInstanceId={productInstanceIds?.[0] || ''}
                    place="card"
                    style={1}
                    className="absolute bottom-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white p-0 max-lg:start-2 lg:end-3 lg:top-3 lg:h-11 lg:w-11 [&_svg]:w-5 [&_svg]:text-grayscale-950"
                />
                <Link
                    href={{
                        pathname: '/product/[slug]',
                        params: { slug },
                    }}
                    className="flex h-full flex-col gap-4"
                >
                    <Picture
                        src={gallery?.[0]?.url || ''}
                        alt=""
                        className="max-w-80 bg-[#F2F2F2]"
                    >
                        <VariantColor colors={colorOptions || []} />
                    </Picture>
                    <div className="flex flex-1 flex-col gap-2">
                        <Title title={title} className="mb-auto h-12" />
                        <RateReview
                            className="max-md:hidden"
                            rate={review?.avg}
                            reviewCount={review?.count}
                        />
                        <Price
                            symble={formattedPrice?.fixed?.currency?.symbol}
                            price={formattedPrice?.fixed?.value as number}
                        />
                    </div>
                </Link>
            </div>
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
                    src={gallery?.[0]?.url || ''}
                    alt=""
                    priority={false}
                    width={360}
                    height={360}
                    className="w-ful aspect-square object-cover"
                />
                <ColorBullets colors={colorOptions || []} />
            </div>

            <ProductDetailsCard
                direction="horizontal"
                formattedPrice={formattedPrice}
                review={review}
                title={title}
            />
        </Link>
    )
}
