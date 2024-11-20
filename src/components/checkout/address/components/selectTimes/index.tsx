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
    const t = useTranslations()
    const translateCheckout = useTranslations('checkoutProduct')

    const { getDeliveryDates, deliveryDates, partialAddInfo, cart } =
        useCartActions()
    const selected = cart?.result?.scheduleDate ?? ''

    useEffect(() => {
        if (cart?.result?.shipmentMethodId)
            getDeliveryDates(cart?.result?.shipmentMethodId)
    }, [cart?.result?.shipmentMethodId])

    const handleSelect = (scheduleDateId: string) => {
        partialAddInfo({ scheduleDate: scheduleDateId })
    }

    if (deliveryDates?.result?.length)
        return (
            <RadioGroup
                value={selected}
                className={cn(
                    'scroll-0 flex flex-row justify-start gap-3 overflow-y-auto rounded-2xl border-[0.0625rem] border-[#D3E0E4] px-4 py-6',
                    className
                )}
                onValueChange={handleSelect}
                dir={dir}
            >
                {deliveryDates?.result?.map((time) => (
                    <div
                        key={time?.date}
                        onClick={() => handleSelect(time?.date)}
                        className={cn(
                            'flex min-w-40 flex-col items-start justify-start gap-2 rounded-xl p-4',
                            selected === time?.date && 'bg-[#E6F4FF]'
                        )}
                    >
                        <div className="flex flex-row items-center justify-start gap-2">
                            <RadioGroupItem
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
