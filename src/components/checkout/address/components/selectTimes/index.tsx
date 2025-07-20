'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
    GetDeliveryDate,
    getDeliveryDateAPI,
    useCartActions,
} from '@/queries/cart/useCart'
import { CartData } from '@/redux/cart/cartSlice'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useParams } from 'next/navigation'
import LocaleDateFormatter from '@/components/showDate&Time/ShowDateByLocale'

interface SelectTimesProps {
    className?: string
    cart: CartData
}

const SkeletonLoader: FC = () => (
    <div className="flex w-full animate-pulse flex-col items-start gap-2 rounded-xl border border-grayscale-100 bg-white p-4">
        <div className="h-4 w-1/3 rounded bg-grayscale-200" />
        <div className="h-6 w-2/3 rounded bg-grayscale-200" />
        <div className="h-3 w-1/2 rounded bg-grayscale-200" />
        <div className="h-10 w-full rounded bg-grayscale-200" />
    </div>
)

const SelectTimes: FC<SelectTimesProps> = ({ className, cart }) => {
    const { locale } = useParams()
    const t = useTranslations()
    const translateCheckout = useTranslations()
    const { partialAddInfo } = useCartActions()
    const selected = cart?.scheduleDate as string
    const [loadingDate, setLoadingDate] = useState<string | null>(null)

    const { data: deliveryDates, isLoading: isFetchingDates } = useQuery({
        queryKey: ['DeliveryDate'],
        queryFn: async (): Promise<GetDeliveryDate> =>
            await getDeliveryDateAPI(cart?.shipmentMethodId as string),
        placeholderData: keepPreviousData,
        enabled: !!cart?.shipmentMethodId,
    })

    const handleSelect = async (date: string) => {
        setLoadingDate(date)

        await partialAddInfo?.({ scheduleDate: date }).finally(() =>
            setLoadingDate(null)
        )
    }

    // useEffect(() => {
    //     if (!selected && deliveryDates?.result?.length) {
    //         const availableIndex = deliveryDates?.result?.findIndex(
    //             (item) => item.available
    //         )
    //         const dateToSelect =
    //             availableIndex === -1
    //                 ? deliveryDates?.result[0].date
    //                 : deliveryDates?.result[availableIndex].date

    //         setSelectedIndex(availableIndex)
    //         handleSelect(dateToSelect!)
    //     }
    // }, [selected, deliveryDates])

    const breakpoints = {
        320: { slidesPerView: 2.2, spaceBetween: 4 },
        420: { slidesPerView: 2.8, spaceBetween: 4 },
        650: { slidesPerView: 3, spaceBetween: 8 },
        992: { slidesPerView: 3.5, spaceBetween: 12 },
        1280: { slidesPerView: 4, spaceBetween: 12 },
        1367: { slidesPerView: 4.5, spaceBetween: 12 },
        1441: { slidesPerView: 5, spaceBetween: 16 },
    }
    return (
        <div className="relative max-w-2xl 2xl:max-w-3xl">
            <div className="relative mb-4 mt-6 h-0.5 w-full bg-grayscale-200">
                <p className="absolute start-0 top-0 z-10 -translate-y-1/2 bg-white pe-4 text-sm text-grayscale-700">
                    {t('delivery-date')}
                </p>
            </div>
            <Swiper
                centeredSlides={true}
                breakpoints={breakpoints}
                className="w-full"
            >
                {isFetchingDates
                    ? Array.from({ length: 5 }).map((_, index) => (
                          <SwiperSlide key={index}>
                              <SkeletonLoader />
                          </SwiperSlide>
                      ))
                    : deliveryDates?.result?.map(
                          (
                              {
                                  date,
                                  available,
                                  dayOfWeek,
                                  timeStart,
                                  timeEnd,
                              },
                              index
                          ) => {
                              const isCurrentDate = selected
                                  ? selected === date
                                  : false
                              const isLoading = loadingDate === date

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
                                          <LocaleDateFormatter
                                              isoDate={date}
                                              locale={locale as string}
                                          />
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
                                                  ? t('selected-date')
                                                  : t('select-date')
                                          }
                                          onClick={() => handleSelect(date)}
                                          disabled={isLoading}
                                      >
                                          {isLoading ? (
                                              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary-700 border-t-transparent" />
                                          ) : isCurrentDate ? (
                                              <TickCircle variant="Bold" />
                                          ) : (
                                              t('select')
                                          )}
                                      </Button>
                                  </SwiperSlide>
                              )
                          }
                      )}
            </Swiper>
        </div>
    )
}

export default SelectTimes
