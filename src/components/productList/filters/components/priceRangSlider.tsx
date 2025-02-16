import RangeSlider, { Range } from '@/components/rangeSlider.tsx'
import { FilterPrice } from '@/queries/productList/getProductList'
import { useEffect, useState } from 'react'

import type { FC } from 'react'

interface PriceRangSliderProps {
    min: FilterPrice
    max: FilterPrice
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
    const [price, setPrice] = useState<Range>({
        from: min?.value,
        to: max?.value,
    })

    useEffect(()=>{
        console.log({price})
    },[price])

    useEffect(() => {
        if (from !== price?.from || to !== price?.to) {
            if (from && from < min?.value)
                setPrice((lastData) => ({ ...lastData, from: min?.value }))
            else
                setPrice((lastData) => ({
                    ...lastData,
                    from: from ?? lastData.from,
                }))
            if (to && to > max?.value)
                setPrice((lastData) => ({ ...lastData, to: max?.value }))
            else
                setPrice((lastData) => ({ ...lastData, to: to ?? lastData.to }))
        }
    }, [from, to])

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (price?.from < min?.value)
                onChange({ from: min?.value, to: to ?? max?.value })
            if (price?.to > max?.value)
                onChange({ from: from ?? min?.value, to: max?.value })
            if (
                (price.from != min?.value || price.to != max?.value) &&
                price?.from >= min?.value &&
                price?.to <= max?.value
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
            prefix={min?.currency?.symbol}
            min={Number(min?.value)}
            max={Number(max?.value)}
        />
    )
}

export default PriceRangSlider
