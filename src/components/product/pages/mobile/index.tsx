'use client'
import ButtonAddToCart from '@/components/buttons/addToCart'
import Price from '@/components/prices/price'
import useReviewRating from '@/hooks/useReviewRating'
import { Link } from '@/navigation'
import useProductData from '@/queries/product/useProductData'
import { ArrowRight2, Profile2User, ShieldTick } from 'iconsax-react'
import Image from 'next/image'
import { Fragment, useEffect, useState } from 'react'
import Breadcrumb from '../../../breadcrumb'
import CardProductReview from '../../../cards/product-review'
// import CarouselProductCompareMobile from '../../../carousels/product-compare-mobile'
import useProductRelated from '@/queries/product/useProductRelated'
import CarouselProducts from '../../../carousels/products'
import ContainerPrimary from '../../../containers/primary'
import HeaderProductMobile from '../../../headers/product-mobile'
import SliderProductMobile from '../../../sliders/product-mobile'
import AboutProduct from '../../aboutProduct'
import CustomerRatings from '../../customerRatings'
import FeatureColors from '../../features/colors'
import FeatureProtection from '../../features/protection'
import FeatureSelect from '../../features/select'
import ReviewCount from '../../reviewCount'
import Sellers from '../../sellers'
import useReviews from '@/queries/reviews/useReviews'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'

const dataAllReviews = [
    {
        name: 'Darcy',
        title: 'Great material, Come the next Day, Good Price',
        description:
            'Not usually an Chaharsough clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
        image: '/images/product/product-5.png',
        rate: 4,
        reply: {
            name: 'jessica simpson',
            url: '#',
            description:
                'Hello. This is Lea from Straight Talk Wireless. Thank you for the feedback and the perfect rating. Have a great day!',
        },
    },
    {
        name: 'Lisa',
        description:
            'Not usually an Chaharsough clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
        rate: 1,
    },
    {
        name: 'Shannon',
        title: 'So comfortable, runs large',
        description: `I typically wesr a 16 in most other brands so that's what I ordered in the white pair. They are lightweight and quite comfortable but they definitely ran large. I exchanged them for a 14 which fit much better but I feel like I could probably even do a 12 since the pants start to stretch/loosen up after an hour or so of wearing them. Perfect lightweight option for hot summer days.`,
        rate: 5,
    },
    {
        name: 'Shannon',
        title: 'Amazing Clothes!',
        description: `I bought these in the light denim wash and the dark denim wash and they are very different jeans. The light denim is *perfect* and exactly what I was looking for. Baggy/flared right at the ideal spot on the leg, where it's still fitted in the butt/thigh area so it doesn't look frumpy. The dark wash is a lot baggier starting higher up on the leg, so it's not as flattering, but both fit great in my waist and are so comfortable. Can't believe how cheap these are for the quality! I used to buy everlane, Abercrombie, and even more expensive brands like AG and these jeans still have become my absolute favorite!`,
        rate: 4,
    },
    {
        name: 'Shannon',
        title: 'Amazing Clothes!',
        description: `I bought these in the light denim wash and the dark denim wash and they are very different jeans. The light denim is *perfect* and exactly what I was looking for. Baggy/flared right at the ideal spot on the leg, where it's still fitted in the butt/thigh area so it doesn't look frumpy. The dark wash is a lot baggier starting higher up on the leg, so it's not as flattering, but both fit great in my waist and are so comfortable. Can't believe how cheap these are for the quality! I used to buy everlane, Abercrombie, and even more expensive brands like AG and these jeans still have become my absolute favorite!`,
        rate: 4,
    },
    {
        name: 'Darcy',
        title: 'Great material, Come the next Day, Good Price',
        description:
            'Not usually an Chaharsough clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
        image: '/images/product/product-5.png',
        rate: 4,
        reply: {
            name: 'jessica simpson',
            url: '#',
            description:
                'Hello. This is Lea from Straight Talk Wireless. Thank you for the feedback and the perfect rating. Have a great day!',
        },
    },
    {
        name: 'Lisa',
        description:
            'Not usually an Chaharsough clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
        rate: 1,
    },
    {
        name: 'Shannon',
        title: 'So comfortable, runs large',
        description: `I typically wesr a 16 in most other brands so that's what I ordered in the white pair. They are lightweight and quite comfortable but they definitely ran large. I exchanged them for a 14 which fit much better but I feel like I could probably even do a 12 since the pants start to stretch/loosen up after an hour or so of wearing them. Perfect lightweight option for hot summer days.`,
        rate: 5,
    },
    {
        name: 'Shannon',
        title: 'Amazing Clothes!',
        description: `I bought these in the light denim wash and the dark denim wash and they are very different jeans. The light denim is *perfect* and exactly what I was looking for. Baggy/flared right at the ideal spot on the leg, where it's still fitted in the butt/thigh area so it doesn't look frumpy. The dark wash is a lot baggier starting higher up on the leg, so it's not as flattering, but both fit great in my waist and are so comfortable. Can't believe how cheap these are for the quality! I used to buy everlane, Abercrombie, and even more expensive brands like AG and these jeans still have become my absolute favorite!`,
        rate: 4,
    },
    {
        name: 'Shannon',
        title: 'Amazing Clothes!',
        description: `I bought these in the light denim wash and the dark denim wash and they are very different jeans. The light denim is *perfect* and exactly what I was looking for. Baggy/flared right at the ideal spot on the leg, where it's still fitted in the butt/thigh area so it doesn't look frumpy. The dark wash is a lot baggier starting higher up on the leg, so it's not as flattering, but both fit great in my waist and are so comfortable. Can't believe how cheap these are for the quality! I used to buy everlane, Abercrombie, and even more expensive brands like AG and these jeans still have become my absolute favorite!`,
        rate: 4,
    },
]

export default function ProductPageMobile() {
    const translateProduct = useTranslations('productPage')
    const t = useTranslations()
    const { slug } = useParams()
    const { suggestedInstance, attributes, product } = useProductData()
    const { data: reviewsData } = useReviews(slug[1])

    const rating = useReviewRating()
    const avg = rating?.result?.avg?.toFixed(1)
    const total = rating?.result?.total

    const instance = suggestedInstance

    const [relatedProduct, setRelatedProduct] = useState()

    const { data } = useProductRelated({
        slug: product?.category?.slug,
        productId: product?.id,
    })

    useEffect(() => {
        if (data?.result?.length) {
            setRelatedProduct(data?.result)
        }
    }, [data])

    const breadcrumbData = [
        {
            title: product?.category?.name ?? 'Category Name',
            url: `/search/${product?.category?.slug}`,
        },
    ]

    return (
        <>
            <HeaderProductMobile />

            <ContainerPrimary className="mt-4">
                <SliderProductMobile />
            </ContainerPrimary>

            <ContainerPrimary className="my-5">
                <Breadcrumb data={breadcrumbData} />
            </ContainerPrimary>

            <ContainerPrimary>
                <div className="flex items-center justify-between">
                    <p className="text-lg underline underline-offset-8">
                        {instance?.store.name}
                    </p>

                    <ReviewCount rate={Number(avg)} number={total} />
                </div>

                <h1 className="mt-3 text-xl font-bold text-black">
                    {product?.name}
                </h1>
                <span className='text-sm mt-10'>
                {instance?.title}

                </span>

                <p className="font-normal">{translateProduct('purchased')}</p>

                <hr className="mt-5 border-t-2" />

                {/* features */}
                {attributes?.map((item, index) => {
                    return (
                        <Fragment key={index}>
                            {item?.field.type === 'select' && (
                                <FeatureSelect {...item} />
                            )}

                            {item?.field.type === 'color' && (
                                <FeatureColors {...item} />
                            )}
                        </Fragment>
                    )
                })}
            </ContainerPrimary>

            {/* <hr className="border-t-8" />
            <ContainerPrimary className="px-4 py-5 opacity-30">
                <FeatureProtection />
            </ContainerPrimary> */}
            <hr className="border-t-8" />

            {/* members shiping */}
            <ContainerPrimary className="bg-white">
                {/* <div className="mt-5 flex items-start gap-2 text-black">
                    <Profile2User size="1.5rem" />

                    <span>{translateProduct('shipping-message')}</span>
                </div> */}

                <div className="my-3 flex items-start gap-2 font-bold text-black">
                    <ShieldTick size="1.5rem" />

                    <span>{translateProduct('90-day')}</span>

                    <Link
                        // @ts-expect-error
                        href={`/terms`}
                        className="ms-4 font-normal underline underline-offset-2"
                    >
                        {t('details')}
                    </Link>
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />
            <ContainerPrimary className="pb-10">
                <Sellers />
            </ContainerPrimary>
            <hr className="border-t-8" />

            {/* banner */}
            <ContainerPrimary className="py-4">
                <div className="flex items-center gap-2 rounded-lg bg-[#F02D3A] p-4 text-white">
                    <Image
                        width={200}
                        priority={false}
                        height={200}
                        src="/images/icons/logo-1.svg"
                        alt=""
                    />

                    <p className="text-xs font-black">
                        About Chaharsough + and All the benefits
                    </p>

                    <Link
                        // @ts-expect-error
                        href={''}
                        className="ms-auto"
                    >
                        <ArrowRight2 size="1.125rem" />
                    </Link>
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />

            {/* Related products */}
            <ContainerPrimary className="pb-10">
                <CarouselProducts
                    title={translateProduct('products-related')}
                    data={relatedProduct ? relatedProduct : []}
                />
            </ContainerPrimary>

            <hr className="border-t-8" />

            <ContainerPrimary className="p-5">
                <div className="rounded-2xl p-5 shadow-xl">
                    <AboutProduct />
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />

            {/* customer rating */}
            <ContainerPrimary className="py-5">
                <CustomerRatings />
            </ContainerPrimary>

            {/* comments */}
            {(reviewsData?.result?.length ?? 0) > 0 && (
                <ContainerPrimary className="mt-10">
                    <div className="flex items-center justify-between">
                        <p className="text-lg font-bold">
                            Most relative Comments
                        </p>
                        <Link
                            // @ts-expect-error
                            href={'/reviews/ddd'}
                            className="pointer-events-none underline underline-offset-1 opacity-30"
                        >
                            See More
                        </Link>
                    </div>

                    <div className="scroll-0 flex w-full flex-nowrap gap-3 overflow-x-auto py-3">
                        {reviewsData?.result?.map((item, index) => (
                            <CardProductReview
                                key={`card-review-${index}`}
                                {...item}
                            />
                        ))}
                    </div>
                </ContainerPrimary>
            )}

            <div className="mt-auto py-16">
                <div
                    className="fixed bottom-0 end-0 start-0 z-30 flex items-center justify-between bg-white p-3"
                    style={{ boxShadow: '0px -4px 4px 0px #D0D0D036' }}
                >
                    <Price
                        formattedPrice={instance?.formattedPrice}
                        className="max-w-32 flex-wrap"
                    />

                    <ButtonAddToCart
                        className="h-10 w-48"
                        productInstanceId={instance?.id}
                    />
                </div>
            </div>
        </>
    )
}
