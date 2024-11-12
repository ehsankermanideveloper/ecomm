'use client'
import CardProductCompare from '@/components/cards/product-compare'
import { Scrollbar } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import dataCompare from './data'

export default function FeatureCompareProducts() {
    const height = `${4 * 4.5}rem`
    return (
        <div className="mt-10">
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
                                {dataCompare?.map((item: any, index) => (
                                    <SwiperSlide
                                        key={`product-compare-item-${index}`}
                                    >
                                        <div className="flex h-full flex-col">
                                            <CardProductCompare
                                                {...item}
                                                className="h-auto px-2.5"
                                            />

                                            <div
                                                className={`mt-auto flex w-full flex-col overflow-hidden border-b-2 border-t-2 ${index == 3 ? 'rounded-e-2xl border-e-2' : ''} `}
                                                style={{ height }}
                                            >
                                                {item?.compare.map(
                                                    (i: any, j: number) =>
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
                                                )}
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
