import RangeSlider from '@/components/rangeSlider.tsx'
import { useCallback, useRef } from 'react'

import type { FC } from 'react'
import { PriceRange } from '../types'

interface PriceRangSliderProps {
    min: number
    max: number
    from?: number
    to?: number
    className?: string
    onChange?: (price: PriceRange) => void
}

const PriceRangSlider: FC<PriceRangSliderProps> = ({
    min,
    max,
    from,
    to,
    className,
    onChange = () => {},
}) => {
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    const handleOnChange = useCallback(
        (price: { from: number; to: number }) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }

            timeoutRef.current = setTimeout(() => {
                if (price.to !== to || price.from !== from) {
                    onChange({ max: price.to, min: price.from })
                }
            }, 1000)
        },
        []
    )
 

    return (
        <RangeSlider
            from={from}
            to={to}
            onchange={(e) => {
                if (e.from !== min || e.to !== max) {
                    handleOnChange({ to: e.to, from: e.from })
                }
            }}
            className={className}
            prefix="$"
            min={Number(min)}
            max={Number(max)}
        />
    )
}

export default PriceRangSlider
