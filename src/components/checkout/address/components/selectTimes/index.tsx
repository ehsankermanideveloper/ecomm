import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { selectCart } from '@/redux/cart/cartSlice'
import { useEffect, useState, type FC } from 'react'
import { useSelector } from 'react-redux'

interface SelectTimesProps {}

const times = [
    {
        id: '123456781',
        dayOfWeek: 'Monday',
        dayOfDate: '12',
        description: 'Time at 9 until 22',
        status: true,
    },
    {
        id: '123456782',
        dayOfWeek: 'Tuesday',
        dayOfDate: '13',
        description: 'Time at 9 until 22',
        status: true,
    },
    {
        id: '123456784',
        dayOfWeek: 'Wednesday',
        dayOfDate: '14',
        description: 'Time at 9 until 22',
        status: false,
    },
    {
        id: '123456785',
        dayOfWeek: 'Thursday',
        dayOfDate: '15',
        description: 'Time at 9 until 22',
        status: true,
    },
]

const SelectTimes: FC<SelectTimesProps> = ({}) => {
    const { getDeliveryDates, deliveryDates, partialAddInfo } = useCartActions()
    const { cart } = useSelector(selectCart)
    const selected = cart?.scheduleDate ?? ''

    useEffect(() => {
        console.log(cart)
        if (cart?.shipmentMethodId) getDeliveryDates(cart?.shipmentMethodId)
    }, [cart?.shipmentMethodId])

    const handleSelect = (scheduleDateId: string) => {
        partialAddInfo({ scheduleDate: scheduleDateId })
    }
    return (
        <RadioGroup
            value={selected}
            className="scroll-0 flex flex-row justify-start gap-3 overflow-y-auto rounded-2xl border-[1px] border-[#D3E0E4] px-4 py-6"
            onValueChange={handleSelect}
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
                        <RadioGroupItem value={time?.date} id={time?.date} />
                        <span className="text-lg font-medium text-[#202c31]">
                            {time?.dayOfWeek}
                        </span>
                    </div>
                    <span className="text-2xl font-bold text-[#3840ff]">
                        {time?.dayOfMonth}
                    </span>
                    <span className="text-sm font-medium text-[#787878]">
                        {`Time at ${time?.timeStart} until ${time?.timeEnd}`}
                    </span>
                </div>
            ))}
        </RadioGroup>
    )
}
export default SelectTimes
