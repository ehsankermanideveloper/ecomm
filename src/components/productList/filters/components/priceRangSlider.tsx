import RangeSlider, { Range } from '@/components/rangeSlider.tsx'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { FC } from 'react'

interface PriceRangSliderProps {
    min: number
    max: number
    from?: number
    to?: number
    className?: string
    onChange?: (price: Range) => void
}

const PriceRangSlider: FC<PriceRangSliderProps> = ({
    min,
    max,
    from,
    to,
    className,
    onChange = () => {},
}) => {
    const [price, setPrice] = useState<Range>({ from: min, to: max })

    useEffect(() => {
        if (from !== price?.from || to !== price?.to) setPrice({ from, to })
    }, [from, to])

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            onChange(price)
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    }, [price])

    return (
        <RangeSlider
            from={from}
            to={to}
            onchange={setPrice}
            className={className}
            prefix="$"
            min={Number(min)}
            max={Number(max)}
        />
    )
}

export default PriceRangSlider
