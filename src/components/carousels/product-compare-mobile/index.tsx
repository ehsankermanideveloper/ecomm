'use client'
import React, { useEffect, useRef, useState } from 'react'
import { SwiperSlide } from 'swiper/react'
import { Link } from '@/navigation'
import { I3DCubeScan } from 'iconsax-react'
import { cn } from '@/lib/utils'
import Carousel from '@/components/carousels/carousel'
import ButtonShowMoreLess from '@/components/buttons/show-more-less'
import Price from '@/components/prices/price'
import Image from 'next/image'

const data = Array.from({ length: 4 })

export default function CarouselProductCompareMobile() {
    const [activeSlide, setActiveSlide] = useState<number>(0)
    const [more, setMore] = useState(0)

    const displayFeature = useRef<HTMLDivElement | null>(null)

    return (
        <div>
            <Carousel
                nextID="product-compare-mobile-nextID"
                prevID="product-compare-mobile-prevID"
                title="Compare"
                responsive={{
                    320: {
                        slidesPerView: 2.1,
                    },
                }}
                onSlideChange={(e) => {
                    setActiveSlide(e.activeIndex)
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`product-compare-item-${index}`}>
                        <>
                            <div className="border-b py-5">
                                <div
                                    className={cn(
                                        'flex min-h-[27rem] flex-col items-center gap-3 px-4 text-center',
                                        index < data.length - 1 && 'border-e'
                                    )}
                                >
                                    <div>
                                        <p className="max-w-[10ch] font-bold">
                                            Samsung Calaxy S24 +
                                        </p>

                                        <button className="text-xs font-normal text-[#638FFF]">
                                            Change model
                                        </button>
                                    </div>

                                    <div>
                                         <Image
                   loading="lazy"
                                            width={100}
                                            height={100}
                                            alt=""
                                            src="/images/product/phone-2.png"
                                        />
                                    </div>

                                    <div className="flex flex-col items-start gap-3 self-start">
                                        <div className="grid grid-cols-3 gap-1">
                                            {['128GB', '256GB', '512GB'].map(
                                                (item) => (
                                                    <div
                                                        key={item}
                                                        className="rounded-md border bg-white p-1 text-xs"
                                                    >
                                                        {item}
                                                    </div>
                                                )
                                            )}
                                        </div>

                                        <div className="grid w-full grid-cols-3 gap-1">
                                            {[
                                                'red',
                                                'blue',
                                                'green',
                                                'black',
                                            ].map((item) => (
                                                <div
                                                    key={item}
                                                    className="flex items-center justify-center rounded-md border bg-white p-1"
                                                >
                                                    <div
                                                        className="aspect-square w-5 rounded-full"
                                                        style={{
                                                            backgroundColor:
                                                                item,
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <Price
                                            formattedPrice={{
                                                fixed: {
                                                    currency: {
                                                        symbol: '$',
                                                        name: '',
                                                    },
                                                    value: 36,
                                                },
                                            }}
                                            discount={35}
                                            className="flex-wrap gap-0 text-lg text-[#424242]"
                                        />
                                    </div>

                                    <Link
                                        // @ts-expect-error
                                        href={''}
                                        className="mt-auto flex h-9 w-20 items-center justify-center rounded-lg bg-primary-600 font-semibold text-white"
                                    >
                                        Buy
                                    </Link>
                                </div>
                            </div>

                            <div className="relative py-5">
                                <div className="relative h-10">
                                    <p
                                        className={cn(
                                            'absolute end-0 inline-block translate-x-1/2 text-lg font-bold duration-300',
                                            activeSlide == index
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                        )}
                                    >
                                        Display
                                    </p>
                                </div>

                                <div
                                    className={cn(
                                        'flex flex-col items-center gap-3 px-4 text-center',
                                        index < data.length - 1 && 'border-e'
                                    )}
                                >
                                    <I3DCubeScan size="1.5rem" />
                                    <span className="font-bold">6.1”</span>

                                    <p className="text-[0.5rem]">
                                        Super Retina XDR Display, , 120Hz,
                                        HDR10+, 2000 nits (peak)
                                    </p>
                                    <p className="text-[0.5rem]">
                                        2556-by-1179-pixel resolution at 460 ppi
                                    </p>
                                    <p className="text-[0.5rem]">
                                        Wide Color display (P3)
                                    </p>
                                </div>
                            </div>

                            <div
                                className={cn('overflow-hidden duration-300')}
                                style={{
                                    maxHeight: more
                                        ? Number(
                                              displayFeature.current
                                                  ?.clientHeight
                                          )
                                        : 0,
                                }}
                            >
                                <div
                                    className="h-96 bg-red-50"
                                    ref={displayFeature}
                                />
                            </div>
                        </>
                    </SwiperSlide>
                ))}
            </Carousel>

            <ButtonShowMoreLess lessCount={0} moreCount={1} setter={setMore} />
        </div>
    )
}
