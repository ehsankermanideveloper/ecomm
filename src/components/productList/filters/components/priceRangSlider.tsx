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
        (price: PriceRange) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }

            timeoutRef.current = setTimeout(() => {
                if (price.max !== to || price.min !== from) {
                    onChange(price)
                }
            }, 1000)
        },
        [onChange]
    )

    return (
        <RangeSlider
            from={from}
            to={to}
            onchange={(e) => {
                if (e.from !== min || e.to !== max) {
                    handleOnChange({ max: e.to, min: e.from })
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
