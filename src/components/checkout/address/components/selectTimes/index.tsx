'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'

interface SelectTimesProps {
    className?: string
}

const SelectTimes: FC<SelectTimesProps> = ({ className }) => {
    const dir = useDir()
    const translateCheckout = useTranslations('checkoutProduct')

    const { getDeliveryDates, deliveryDates, partialAddInfo, cart } =
        useCartActions()
    const selected = cart?.scheduleDate ?? ''

    useEffect(() => {
        if (cart?.shipmentMethodId) getDeliveryDates(cart?.shipmentMethodId)
    }, [cart?.shipmentMethodId])

    const handleSelect = (scheduleDateId: string) => {
        partialAddInfo({ scheduleDate: scheduleDateId })
    }

    if (deliveryDates?.result?.length)
        return (
            <RadioGroup
                value={selected}
                className={cn(
                    'grid grid-cols-12 rounded-2xl border-[0.0625rem] border-[#D3E0E4] px-4 py-6',
                    className
                )}
                onValueChange={handleSelect}
                dir={dir}
            >
                {deliveryDates?.result?.map((time) => (
                    <div
                        key={time?.date}
                        onClick={() => {
                            if (time?.available) handleSelect(time?.date)
                        }}
                        className={cn(
                            'col-span-6 flex min-w-40 flex-col items-start justify-start gap-2 rounded-xl p-4 sm:col-span-4 lg:col-span-3',
                            selected === time?.date && 'bg-[#E6F4FF]',
                            !time.available && 'opacity-50'
                        )}
                    >
                        <div className="flex flex-row items-center justify-start gap-2">
                            <RadioGroupItem
                                disabled={!time.available}
                                value={time?.date}
                                id={time?.date}
                            />
                            <span className="text-lg font-medium text-[#202c31]">
                                {time?.dayOfWeek}
                            </span>
                        </div>
                        <span className="text-2xl font-bold text-[#3840ff]">
                            {time?.dayOfMonth}
                        </span>
                        <span className="text-sm font-medium text-[#787878]">
                            {translateCheckout('delivery-time', {
                                timeStart: time?.timeStart,
                                timeEnd: time?.timeEnd,
                            })}
                        </span>
                    </div>
                ))}
            </RadioGroup>
        )
}
export default SelectTimes
