'use client'
import React from 'react'
import HeaderProductMobile from '../header__product-mobile'
import SliderProductMobile from '../slider__product-mobile'
import ContainerPrimary from '../container__primary'
import Breadcrumb from '../breadcrumb'
import ReviewCount from '../product/reviewCount'
import FeatureColors from '../product/featureColors'
import FeatureGroupSize from '../product/featureGroupSize'
import FeatureSize from '../product/featureSize'
import { ArrowRight2, Profile2User, ShieldTick } from 'iconsax-react'
import CarouselSimilarProducts from '../carousel__similar-products'
import AboutProduct from '../product/aboutProduct'
import CustomerRatings from '../product/customerRatings'
import CarouselProductCustomerImages from '../carousel__product-customer-images'
import ButtonModal from '../button__modal'
import ModalProductGallery from '../modal__product-gallery'
import Modal from '../modal'
import ModalCustomerImages from '../modal__customer-images'
import { Link } from '@/navigation'
import CardProductReview from '../card__product-review'
import FeatureProtection from '../product/featureProtection'
import Sellers from '../product/sellers'
import CarouselProductCompareMobile from '../carousel__product-compare-mobile'
import Price from '../product/price'
import ModalAddToCart from '../modal__addTocart'
import { result } from 'lodash'
import useGetProduct from '@/queries/useGetProduct'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'

const breadcrumbData = [
    { title: 'Sub page', url: '/category/saving-3/kkkk' },
    { title: 'Sub page', url: '/product/saving-3/kkkk' },
]

const dataTags = [
    { name: 'price', review: 20 },
    { name: 'material', review: 100 },
    { name: 'size', review: 3 },
    { name: 'appearnce', review: 53 },
    { name: 'comfort', review: 15 },
    { name: 'fit', review: 15 },
]

const dataAllReviews = [
    {
        name: 'Darcy',
        title: 'Great material, Come the next Day, Good Price',
        description:
            'Not usually an E-comme clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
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
            'Not usually an E-comme clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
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
            'Not usually an E-comme clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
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
            'Not usually an E-comme clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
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

const data = Array.from({ length: 9 })

type Props = {
    id: string
    slug: string
}

export default function ProductPageMobile({ id, slug }: Props) {
    const { data: product } = useQuery({
        queryKey: ['get product by id', id],
        queryFn: async () => {
            return await api(`/market/product/${id}/${slug}`)
        },
    })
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
                    <Link
                        href={''}
                        className="text-lg underline underline-offset-2"
                    >
                        Jessica Simpson
                    </Link>

                    <ReviewCount rate={4.9} number={107} />
                </div>

                <h1 className="mt-3 text-xl font-bold text-black">
                    Jessica Simpson Women's and Women's Plus Open Back Maxi Cami
                    Dress
                </h1>

                <p className="font-normal">Price when purchased Online !</p>

                <hr className="mt-5 border-t-2" />

                {/* features */}
                {/* <FeatureGroupSize
                    title="Clothing Size Group"
                    data={[
                        {
                            name: 'Women',
                            currecy: '$',
                            price: '36.00',
                            status: true,
                        },
                        {
                            name: `Women's plus`,
                            currecy: '$',
                            price: '40.00',
                            status: false,
                        },
                    ]}
                />

                <FeatureColors
                    title="Color"
                    data={[
                        { name: 'red', color: 'red', status: true },
                        { name: 'green', color: 'green', status: true },
                        { name: 'blue', color: 'blue', status: false },
                    ]}
                />

                <FeatureSize
                    title="Clothig Size"
                    guide={{ name: 'Size Guide', url: '##' }}
                    data={[
                        { name: 'XS', status: true },
                        { name: 'S', status: false },
                        { name: 'M', status: false },
                        { name: 'L', status: true },
                    ]}
                /> */}
            </ContainerPrimary>

            <hr className="border-t-8" />
            <ContainerPrimary className="px-4 py-5">
                <FeatureProtection />
            </ContainerPrimary>
            <hr className="border-t-8" />

            {/* members shiping */}
            <ContainerPrimary className="bg-white">
                <div className="mt-5 flex items-start gap-2 text-black">
                    <Profile2User size="24" />

                    <span>
                        Members with Plus status get free online Shipping.
                    </span>
                </div>

                <div className="my-3 flex items-start gap-2 font-bold text-black">
                    <ShieldTick size="24" />

                    <span>Free 90-Day Returns</span>

                    <Link
                        href={`#`}
                        className="ms-4 font-normal underline underline-offset-2"
                    >
                        Details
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
                    <img src="/images/icons/logo-1.svg" alt="" />

                    <p className="text-xs font-black">
                        About E-comme + and All the benefits
                    </p>

                    <Link href={''} className="ms-auto">
                        <ArrowRight2 size={18} />
                    </Link>
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />
            <ContainerPrimary className="py-5">
                <CarouselProductCompareMobile />
            </ContainerPrimary>
            <hr className="border-t-8" />

            {/* product similer */}
            <ContainerPrimary>
                <CarouselSimilarProducts />
            </ContainerPrimary>

            <hr className="border-t-8" />

            <ContainerPrimary className="p-5">
                <div className="rounded-2xl p-5 shadow-xl">
                    <AboutProduct description="" specification={[]} />
                </div>
            </ContainerPrimary>

            {/* suggestion */}
            <ContainerPrimary className="py-5">
                <p className="text-lg font-bold">Product suggestion</p>
                <div className="scroll-0 mt-4 flex w-full flex-nowrap gap-1.5 overflow-x-auto">
                    {Array.from({ length: 12 }).map((_, index) => (
                        <button
                            key={`suggestion-${index}`}
                            className="rounded-lg border border-[#CDCFD2] px-3 py-2"
                        >
                            shoes
                        </button>
                    ))}
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />

            {/* customer rating */}
            <ContainerPrimary className="py-5">
                <CustomerRatings />
            </ContainerPrimary>

            {/* customer images */}
            <ContainerPrimary>
                <div className="mb-4 flex items-center justify-between text-2xl">
                    <p className="font-bold">Customer images</p>
                </div>
                <div className="relative grid grid-cols-4 gap-4">
                    {data?.map(
                        (item, index) =>
                            index < 4 && (
                                <div
                                    key={`product-customer-image-${index}`}
                                    className="relative aspect-square w-full overflow-hidden rounded-2xl border"
                                >
                                    <img
                                        src={'/images/product/phone-1.png'}
                                        alt=""
                                        className="h-full w-full"
                                    />
                                </div>
                            )
                    )}
                    {data?.length > 4 && (
                        <ButtonModal
                            activeModal="product-gallery"
                            className="absolute end-0 top-0 z-10 flex aspect-square h-full items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white"
                        >
                            +{data?.length - 8}
                        </ButtonModal>
                    )}

                    <Modal
                        modalName="product-gallery"
                        closeBack
                        component={<ModalProductGallery />}
                        className="lg:max-w-xl"
                    />
                </div>
            </ContainerPrimary>

            {/* comments */}
            <ContainerPrimary className="mt-10">
                <div className="flex items-center justify-between">
                    <p className="text-lg font-bold">Most relative Comments</p>
                    <Link
                        href={'/reviews/ddd'}
                        className="underline underline-offset-1"
                    >
                        See More
                    </Link>
                </div>

                <div className="scroll-0 flex w-full flex-nowrap gap-3 overflow-x-auto py-3">
                    {dataAllReviews.map((item, index) => (
                        <CardProductReview 
                            key={`card-review-${index}`}
                            {...item}
                        />
                    ))}
                </div>
            </ContainerPrimary>

            {/* product similer */}
            <ContainerPrimary>
                <CarouselSimilarProducts />
            </ContainerPrimary>

            <div className="mt-auto py-16">
                <div
                    className="fixed bottom-0 end-0 start-0 z-30 flex items-center justify-between bg-white p-3"
                    style={{ boxShadow: '0px -4px 4px 0px #D0D0D036' }}
                >
                    <Price
                        currency="$"
                        price="36.00"
                        discount={30}
                        className="max-w-32 flex-wrap"
                    />

                    <ButtonModal
                        activeModal="addToCart"
                        className="flex h-12 w-48 items-center justify-center rounded-lg bg-[#3570DB] font-semibold text-white"
                    >
                        Add to cart
                    </ButtonModal>
                </div>
            </div>

            {/* modals */}
            <Modal modalName="addToCart" component={<ModalAddToCart />} />
        </>
    )
}
