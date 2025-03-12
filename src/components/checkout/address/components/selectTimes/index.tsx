'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { FC, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

interface SelectTimesProps {
    className?: string
    onChangeValue?: (scheduleDateId?: string) => void
}

const SelectTimes: FC<SelectTimesProps> = ({ className, onChangeValue }) => {
    const dir = useDir()
    const translateCheckout = useTranslations()
    const { getDeliveryDates, deliveryDates, partialAddInfo, cart } =
        useCartActions()
    const selected = cart?.scheduleDate as string

    useEffect(() => {
        if (cart?.shipmentMethodId) {
            getDeliveryDates(cart.shipmentMethodId)
        }
    }, [cart?.shipmentMethodId, getDeliveryDates])

    const handleSelect = (scheduleDateId: string) => {
        onChangeValue?.(scheduleDateId)
        partialAddInfo({ scheduleDate: scheduleDateId })
    }

    useEffect(() => {
        if (cart?.scheduleDate) onChangeValue?.(selected)
    }, [cart])

    if (!deliveryDates?.result?.length) return null

    return (
        <RadioGroup
            value={selected}
            className={cn(
                'relative w-full rounded-2xl border-[0.0625rem] border-[#D3E0E4] px-4 py-6',
                className
            )}
            onValueChange={handleSelect}
            dir={dir}
        >
            <Swiper
                className="w-full"
                breakpoints={{
                    320: { slidesPerView: 1.5, spaceBetween: 4 },
                    420: { slidesPerView: 2, spaceBetween: 4 },
                    650: { slidesPerView: 3, spaceBetween: 8 },
                    992: { slidesPerView: 4, spaceBetween: 12 },
                    1100: { slidesPerView: 5, spaceBetween: 16 },
                }}
            >
                {deliveryDates.result.map(
                    ({
                        date,
                        available,
                        dayOfWeek,
                        dayOfMonth,
                        timeStart,
                        timeEnd,
                    }) => (
                        <SwiperSlide key={date}>
                            <div
                                onClick={() => available && handleSelect(date)}
                                className={cn(
                                    'flex w-40 flex-col items-start justify-start gap-2 rounded-xl p-4',
                                    selected === date && 'bg-[#E6F4FF]',
                                    !available && 'opacity-50'
                                )}
                            >
                                <div className="flex flex-row items-center justify-start gap-2">
                                    <RadioGroupItem
                                        disabled={!available}
                                        value={date}
                                        id={date}
                                    />
                                    <span className="text-lg font-medium text-[#202c31]">
                                        {dayOfWeek}
                                    </span>
                                </div>
                                <span className="text-2xl font-bold text-[#3840ff]">
                                    {dayOfMonth}
                                </span>
                                <span className="text-sm font-medium text-[#787878]">
                                    {translateCheckout('delivery-time', {
                                        timeStart,
                                        timeEnd,
                                    })}
                                </span>
                            </div>
                        </SwiperSlide>
                    )
                )}
            </Swiper>
        </RadioGroup>
    )
}

export default SelectTimes
