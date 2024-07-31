import RangeSlider from '@/components/rangeSlider.tsx'

import type { FC } from 'react'
import { PriceRange } from '../types'

interface PriceRangSliderProps {
    data: PriceRange
    className?: string
}

const PriceRangSlider: FC<PriceRangSliderProps> = ({ data, className }) => {
    const min = data?.min
    const max = data?.max

    return (
        <RangeSlider
            className={className}
            prefix="$"
            min={Number(min)}
            max={Number(max)}
        />
    )
}
export default PriceRangSlider
