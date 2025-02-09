'use client'
import Image from '@/components/image'
import { ResultOrder } from '@/queries/order/type'
import { ArrowDown2, ArrowUp2, InfoCircle, TickCircle } from 'iconsax-react'
import { useState } from 'react'
import HeaderOrderCard from '../headerOrderCard'
import { useTranslations } from 'next-intl'

export default function CardOrderReturned({ ...order }: ResultOrder) {
    const t = useTranslations()
    const [showProduct, setShowProduct] = useState<boolean>(true)

    const data = Array.from({ length: 4 })

    return (
        <div className="cursor-pointer rounded-2xl border border-grayscale-100 bg-white px-6 py-4">
            {/* header */}
            <HeaderOrderCard {...order} />

            {/* <CardOrderShipping date='' status={}   /> */}

            {/* items */}
            <div className="pt-4">
                <div className="flex items-center justify-between text-[#252525]">
                    <span className="text-lg font-semibold">
                        {t('item')} (8)
                    </span>

                    <button
                        type="button"
                        onClick={() => setShowProduct(!showProduct)}
                    >
                        {showProduct ? (
                            <ArrowUp2 variant="Outline" size="1.5rem" />
                        ) : (
                            <ArrowDown2 variant="Outline" size="1.5rem" />
                        )}
                    </button>
                </div>

                {/* list product */}
                <div
                    className={`relative grid w-full grid-cols-2 gap-6 overflow-hidden duration-200`}
                    style={{
                        maxHeight: showProduct ? 3 * 146 + 24 : 0,
                        marginTop: showProduct ? 12 : 0,
                    }}
                >
                    {data?.map((_, index) => (
                        <div
                            key={`return-${index}`}
                            className="rounded-2xl border border-grayscale-100 p-4"
                        >
                            <div className="flex items-center gap-2 text-lg font-semibold text-[#252525]">
                                <TickCircle color="#6DCB23" size="1.5rem" />
                                <span>The goods were received</span>
                            </div>

                            <div className="mt-3 flex items-center gap-3">
                                <div className="overflow-hidden rounded-md">
                                    <Image
                                        src={'/images/dashboard/shoes.png'}
                                        width={72}
                                        priority={false}
                                        height={72}
                                        alt=""
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <p className="font-medium text-[#252525]">
                                        Nike Shoes - Airzoome Model For Running
                                    </p>
                                    <div className="flex items-center gap-1 text-[#888888]">
                                        <InfoCircle
                                            size="1.5rem"
                                            variant="Outline"
                                        />
                                        Technical defects
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
