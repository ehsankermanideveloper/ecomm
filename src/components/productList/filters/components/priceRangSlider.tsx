import RangeSlider, { Range } from '@/components/rangeSlider.tsx'
import { useEffect, useState } from 'react'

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
        if (from !== price?.from || to !== price?.to) {
            if (from < min) setPrice((lastData) => ({ ...lastData, from: min }))
            else setPrice((lastData) => ({ ...lastData, from }))
            if (to > max) setPrice((lastData) => ({ ...lastData, to: max }))
            else setPrice((lastData) => ({ ...lastData, to }))
        }
    }, [from, to])

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (price?.from < min) onChange({ from: min, to })
            if (price?.to > max) onChange({ from, to: max })
            if (
                (price.from != min || price.to != max) &&
                price?.from >= min &&
                price?.to <= max
            ) {
                onChange(price)
            }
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
