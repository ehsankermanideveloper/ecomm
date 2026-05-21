import ButtonAddToCart from '@/components/buttons/addToCart'
import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import ShowPrice from '@/components/showPrice'
import { Rating } from '@/components/ui/rating'
import { Link } from '@/navigation'
import { FavoritesResultType } from '@/queries/wishlists/getFavorite'
import { useTranslations } from 'next-intl'

export default function MyListCard({
    id,
    product,
    productInstance,
}: FavoritesResultType) {
    const t = useTranslations()
    const colors = [
        productInstance?.fieldsValue?.filter(
            (v: { type: string }) => v.type == 'color'
        )[0]?.value,
    ]

    const image = product?.galleries?.[0]?.file?.link ?? ''

    const title = `${product?.name} ${t('code')}  ${product?.code}`

    const review = productInstance?.review

    return (
        <div className="relative col-span-1">
            <div className="grid w-full grid-cols-1 gap-3">
                <div className="relative aspect-square w-full rounded-2xl">
                    <Image
                        loading="lazy"
                        src={image}
                        alt=""
                        priority={false}
                        width={360}
                        height={360}
                        className="h-full w-full"
                    />

                    <ColorBullets {...{ colors }} />
                </div>
                <div className="space-y-2">
                    <ShowPrice price={productInstance?.formattedPrice} />

                    <Link
                        href={{
                            pathname: `/product/[slug]`,
                            params: { slug: productInstance?.slug },
                        }}
                        className="line-clamp-1 font-yakanEnNum font-medium text-[#666465] lg:text-lg"
                    >
                        {title}
                    </Link>

                    <div className="mt-auto flex justify-start">
                        <Rating value={review?.count} size={24} readOnly />
                    </div>
                </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-2">
                <ButtonAddToCart
                    productInstanceId={productInstance?.id}
                    showOutOfStuckText={productInstance?.amount === 0}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-primary-600 bg-transparent font-medium text-primary-600 !shadow-none"
                />

                <ButtonFavorite
                    style={2}
                    place="card"
                    slug={productInstance?.slug}
                />
            </div>
        </div>
    )
}
