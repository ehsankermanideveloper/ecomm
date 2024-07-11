import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useState, type FC } from 'react'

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
    const [selected, setSelected] = useState<string>('123456781')

    return (
        <RadioGroup
            value={selected}
            className="flex flex-row justify-start gap-3 overflow-y-auto rounded-2xl border-[1px] border-[#D3E0E4] py-6 px-4 scroll-0"
            onValueChange={setSelected}
        >
            {times.map((time) => (
                <div
                    key={time.id}
                    onClick={() => setSelected(time.id)}
                    className={cn(
                        'flex min-w-40 flex-col items-start justify-start gap-2 rounded-xl p-4 ',
                        selected === time.id && 'bg-[#E6F4FF]'
                    )}
                >
                    <div className="flex flex-row items-center justify-start gap-2">
                        <RadioGroupItem value={time.id} id={time.id} />
                        <span className="text-lg font-medium text-[#202c31]">
                            {time.dayOfWeek}
                        </span>
                    </div>
                    <span className="text-2xl font-bold text-[#3840ff]">
                        {time.dayOfDate}
                    </span>
                    <span className="text-sm font-medium text-[#787878]">
                        {time.description}
                    </span>
                </div>
            ))}
        </RadioGroup>
    )
}
export default SelectTimes
