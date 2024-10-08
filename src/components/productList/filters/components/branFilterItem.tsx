import type { FC } from 'react'
import { FilterItem, Brand } from '../types'
import { cn } from '@/lib/utils'
import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
interface CheckboxProps {
    data: FilterItem
    className?: string
}

const Checkbox: FC<CheckboxProps> = ({ data, className }) => {
    return (
        <ul className={cn('flex flex-col gap-6', className)}>
            {data.options.map((option) => (
                <li
                    key={option?.id}
                    className="flex flex-row items-center justify-between text-sm font-normal text-[#46474a]"
                >
                    <span className="flex flex-row items-center justify-start gap-2">
                        <CheckboxInput className="" />
                        {option.name}
                    </span>
                    <span>120</span>
                </li>
            ))}
        </ul>
    )
}
export default Checkbox
