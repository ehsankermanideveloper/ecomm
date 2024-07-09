import RangeSlider from '@/components/rangeSlider.tsx'

import type { FC } from 'react'
import { FilterItem } from '../types'

interface PriceRangSliderProps {
    data: FilterItem
    className?: string
}
const PriceRangSlider: FC<PriceRangSliderProps> = ({ data, className }) => {
    const min = data?.options?.filter((item) => item.name === 'Min')[0]?.value
    const max = data?.options?.filter((item) => item.name === 'Max')[0]?.value

    return <RangeSlider className={className}  prefix="$" min={Number(min)} max={Number(max)} />
}
export default PriceRangSlider
