'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
    GetDeliveryDate,
    getDeliveryDateAPI,
    useCartActions,
} from '@/queries/cart/useCart'
import { getCartData } from '@/redux/cart/cartSlice'
import { useAppDispatch } from '@/redux/store'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { toZonedTime } from 'date-fns-tz'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

interface SelectTimesProps {
    className?: string
    onChangeValue?: (date: string) => void
}

const SelectTimes: FC<SelectTimesProps> = ({ className, onChangeValue }) => {
    const t = useTranslations()
    const dispatch = useAppDispatch()
    const translateCheckout = useTranslations()
    const { partialAddInfo, cart } = useCartActions()

    const selected = cart?.scheduleDate as string

    const { data: deliveryDates } = useQuery({
        queryKey: ['DeliveryDate'],
        queryFn: async (): Promise<GetDeliveryDate> =>
            await getDeliveryDateAPI(cart?.shipmentMethodId as string),
        placeholderData: keepPreviousData,
    })

    const handleSelect = (date: string) => {
        onChangeValue?.(date)
        partialAddInfo?.({ scheduleDate: date }).then((res) => {
            if (res.success) dispatch(getCartData())
        })
    }

    const selectedIndex =
        deliveryDates?.result?.findIndex(({ date }) => date === selected) ?? 0

    return (
        deliveryDates?.result?.length && (
            <div className="relative max-w-2xl 2xl:max-w-3xl">
                <div className="relative mb-4 mt-6 h-0.5 w-full bg-grayscale-200">
                    <p className="absolute start-0 top-0 z-10 -translate-y-1/2 bg-white pe-4 text-sm text-grayscale-700">
                        {t('delivery-date')}
                    </p>
                </div>
                <Swiper
                    breakpoints={{
                        320: { slidesPerView: 2.2, spaceBetween: 4 },
                        420: { slidesPerView: 2.8, spaceBetween: 4 },
                        650: { slidesPerView: 3, spaceBetween: 8 },
                        992: { slidesPerView: 3.5, spaceBetween: 12 },
                        1280: { slidesPerView: 4, spaceBetween: 12 },
                        1440: { slidesPerView: 5, spaceBetween: 16 },
                    }}
                    initialSlide={selectedIndex}
                    centeredSlides
                    className="w-full"
                >
                    {deliveryDates?.result?.map(
                        ({
                            date,
                            available,
                            dayOfWeek,
                            timeStart,
                            timeEnd,
                        }) => {
                            const isCurrentDate = selected === date
                            const zonedDate = toZonedTime(date, 'UTC')

                            return (
                                <SwiperSlide
                                    key={date}
                                    className={cn(
                                        'flex w-full flex-col items-start gap-2 rounded-xl border bg-white p-4',
                                        isCurrentDate
                                            ? 'border-primary-600 bg-primary-50'
                                            : 'border-grayscale-100 text-grayscale-950',
                                        !available
                                            ? 'pointer-events-none opacity-50'
                                            : 'cursor-pointer'
                                    )}
                                >
                                    <p
                                        className={cn(
                                            'text-sm font-medium',
                                            isCurrentDate
                                                ? 'text-primary-900'
                                                : 'text-grayscale-950'
                                        )}
                                    >
                                        {dayOfWeek}
                                    </p>
                                    <p
                                        className={cn(
                                            'font-bold',
                                            isCurrentDate
                                                ? 'text-primary-600'
                                                : 'text-grayscale-950'
                                        )}
                                    >
                                        {date &&
                                            format(zonedDate, 'MMM dd, yyyy')}
                                    </p>
                                    <p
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
                                    </p>
                                    <Button
                                        type="button"
                                        variant="default"
                                        className="w-full bg-primary-50 text-primary-700"
                                        aria-label={
                                            isCurrentDate
                                                ? 'Selected Date'
                                                : 'Select Date'
                                        }
                                        onClick={() => handleSelect(date)}
                                    >
                                        {isCurrentDate ? (
                                            <TickCircle variant="Bold" />
                                        ) : (
                                            'Select'
                                        )}
                                    </Button>
                                </SwiperSlide>
                            )
                        }
                    )}
                </Swiper>
            </div>
        )
    )
}

export default SelectTimes
