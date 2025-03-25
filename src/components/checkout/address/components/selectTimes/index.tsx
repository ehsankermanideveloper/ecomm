'use client'

import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { format } from 'date-fns'
import { TickCircle } from 'iconsax-react'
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
            className={cn(className)}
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
                {deliveryDates?.result?.map(
                    ({ date, available, dayOfWeek, timeStart, timeEnd }) => {
                        const isCurrentDate = selected === date
                        return (
                            <SwiperSlide key={date}>
                                <div
                                    onClick={() =>
                                        available && handleSelect(date)
                                    }
                                    className={cn(
                                        'flex w-40 flex-col items-start justify-start gap-2 rounded-xl border p-4',
                                        isCurrentDate
                                            ? 'border-primary-600 bg-primary-50'
                                            : 'border-grayscale-100 text-grayscale-950',
                                        !available
                                            ? 'pointer-events-none opacity-50'
                                            : 'cursor-pointer'
                                    )}
                                >
                                    <div className="flex flex-row items-center justify-start gap-2">
                                        <RadioGroupItem
                                            disabled={!available}
                                            value={date}
                                            id={date}
                                            className="hidden"
                                        />
                                        <span
                                            className={cn(
                                                'text-sm font-medium',
                                                isCurrentDate
                                                    ? 'text-primary-900'
                                                    : 'text-grayscale-950'
                                            )}
                                        >
                                            {dayOfWeek}
                                        </span>
                                    </div>
                                    <span
                                        className={cn(
                                            'font-bold',
                                            isCurrentDate
                                                ? 'text-primary-600'
                                                : 'text-grayscale-950'
                                        )}
                                    >
                                        {format(date, 'MMM dd, yyyy')}
                                    </span>
                                    <span
                                        className={cn(
                                            'text-xs',
                                            isCurrentDate
                                                ? 'text-primary-500'
                                                : 'text-grayscale-700'
                                        )}
                                    >
                                        {translateCheckout('delivery-time', {
                                            timeStart,
                                            timeEnd,
                                        })}
                                    </span>

                                    <Button
                                        type="button"
                                        variant="default"
                                        className="w-full bg-primary-50 text-primary-700"
                                    >
                                        {selected === date ? (
                                            <TickCircle variant="Bold" />
                                        ) : (
                                            'Select'
                                        )}
                                    </Button>
                                </div>
                            </SwiperSlide>
                        )
                    }
                )}
            </Swiper>
        </RadioGroup>
    )
}

export default SelectTimes
