'use client'
import { Scrollbar } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import Card from '@/components/carousels/products/card'


const dataCompare = [
    {
        id: 'saving-1',
        title: 'iPhone 15pro Max - 512 GB - titanium frame with ...',
        image: '/images/landing/saving-1.png',
        rates: 4.9,
        reviews: 107,
        shipping: 'Free Shipping',
        discount: 35,
        price: 1299,
        currency: '$',
        favorite: true,
        colors: ['#FFD78A', '#292D32', '#D9D9D9'],
        compare: [
            '6.1 in',
            ['12 / 48 MP', 'f.1.9 / f.2.2'],
            '12 MP / f2.2',
            '64 GB',
        ],
    },
    {
        id: 'saving-2',
        title: 'MacBook Pro m3 pro - 14 inch retina Display - 512 GB ... ',
        image: '/images/landing/saving-2.png',
        rates: 4.9,
        reviews: 107,
        shipping: 'Free Shipping',
        fromPrice: 1565,
        toPrice: 1565,
        currency: '$',
        favorite: false,
        colors: ['#FFD78A', '#292D32', '#D9D9D9'],
        compare: [
            '6.1 in',
            ['12 / 48 MP', 'f.1.9 / f.2.2'],
            '12 MP / f2.2',
            '64 GB',
        ],
    },
    {
        id: 'saving-3',
        title: 'iPhone 15pro Max - 512 GB - titanium frame with ...',
        image: '/images/landing/saving-3.png',
        rates: 4.9,
        reviews: 107,
        shipping: 'Free Shipping',
        discount: 35,
        price: 1299,
        currency: '$',
        favorite: false,
        colors: ['#FFD78A', '#292D32', '#D9D9D9'],
        compare: [
            '6.1 in',
            ['12 / 48 MP', 'f.1.9 / f.2.2'],
            '12 MP / f2.2',
            '64 GB',
        ],
    },
    {
        id: 'saving-3',
        title: 'iPhone 15pro Max - 512 GB - titanium frame with ...',
        image: '/images/landing/saving-3.png',
        rates: 4.9,
        reviews: 107,
        shipping: 'Free Shipping',
        discount: 35,
        price: 1299,
        currency: '$',
        favorite: false,
        colors: ['#FFD78A', '#292D32', '#D9D9D9'],
        compare: [
            '6.1 in',
            ['12 / 48 MP', 'f.1.9 / f.2.2'],
            '12 MP / f2.2',
            '64 GB',
        ],
    },
]

export default function FeatureCompareProducts() {
    const height = `${4 * 4.5}rem`
    return (
        <div className="mt-10 opacity-30">
            <h3 className="text-[2rem] font-bold leading-[2.5] text-black">
                Compare with similar items
            </h3>
            <div className="rounded-[1.25rem] bg-white p-4 shadow-lg-light">
                <div className="lg:scroll-0 w-full overflow-x-auto">
                    <div className="grid grid-cols-5">
                        <div className="relative col-span-1 flex items-end">
                            <div
                                className="w-full overflow-hidden rounded-s-2xl border-b-2 border-s-2 border-t-2"
                                style={{ height }}
                            >
                                {[
                                    'Screen size',
                                    'Rear-Facing Camera',
                                    'Front-Facing Camera',
                                    'Memory Capacity',
                                ].map((item, index) => (
                                    <div
                                        key={`product-compare-feature-${index}`}
                                        className={`flex h-[4.5rem] items-center px-3 text-sm font-medium text-black ${index % 2 != 0 ? 'bg-bg-2' : ''}`}
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative col-span-4 flex">
                            <Swiper
                                scrollbar={{
                                    hide: false,
                                    el: '#scrollbar-campare-prodcut',
                                }}
                                slidesPerView={3.2}
                                spaceBetween={0}
                                modules={[Scrollbar]}
                            >
                                {dataCompare.map((item: any, index) => (
                                    <SwiperSlide
                                        key={`product-compare-item-${index}`}
                                    >
                                        <div className="flex h-full flex-col">
                                            <Card
                                                {...item}
                                                locale={'en'}
                                                className="h-auto px-2.5"
                                            />

                                            <div
                                                className={`mt-auto flex w-full flex-col overflow-hidden border-b-2 border-t-2 ${index == 3 ? 'rounded-e-2xl border-e-2' : ''} `}
                                                style={{ height }}
                                            >
                                                {
                                                    //@ts-ignore
                                                    item.compare.map((i, j) =>
                                                        Array.isArray(i) ? (
                                                            <div
                                                                key={`product-compare-feature-${j}`}
                                                                className={`flex h-[4.5rem] flex-col justify-center px-3 text-sm font-medium text-black ${j % 2 != 0 ? 'bg-bg-2' : ''}`}
                                                            >
                                                                {i.map((k) => (
                                                                    <p key={k}>
                                                                        {k}
                                                                    </p>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <div
                                                                key={`product-compare-feature-${j}`}
                                                                className={`flex h-[4.5rem] flex-col justify-center px-3 text-sm font-medium text-black ${j % 2 != 0 ? 'bg-bg-2' : ''}`}
                                                            >
                                                                {i}
                                                            </div>
                                                        )
                                                    )
                                                }
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <div
                                id="scrollbar-campare-prodcut"
                                className="absolute bottom-0 end-4 start-0 z-10 h-0.5 overflow-hidden rounded-full"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
