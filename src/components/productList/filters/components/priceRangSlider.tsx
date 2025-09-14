import { InputWithActionButton } from '@/components/form/inputWithActionButton'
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

    const handleSetMaxPrice = (maxPrice: number) => {
        setPrice((lastPrice) => {
            if (maxPrice > max?.value) return { ...lastPrice, to: max?.value }
            else if (maxPrice < lastPrice?.from)
                return { ...lastPrice, to: lastPrice?.from + 1 }
            else return { ...lastPrice, to: maxPrice }
        })
    }
    const handleSetMinPrice = (minPrice: number) => {
        setPrice((lastPrice) => {
            if (minPrice < min?.value) return { ...lastPrice, from: min?.value }
            else if (minPrice > lastPrice?.to)
                return { ...lastPrice, from: lastPrice?.to - 1 }
            else return { ...lastPrice, from: minPrice }
        })
    }

    return (
        <div className="flex flex-col gap-4">
            <section className="flex flex-row justify-center gap-2">
                <InputWithActionButton
                    type="number"
                    value={String(price?.to)}
                    icon={min?.currency?.symbol}
                    onChange={(e) => handleSetMaxPrice(Number(e.target.value))}
                />
                <InputWithActionButton
                    type="number"
                    value={String(price.from)}
                    icon={min?.currency?.symbol}
                    onChange={(e) => handleSetMinPrice(Number(e.target.value))}
                />
            </section>
            <RangeSlider
                from={from}
                to={to}
                onchange={setPrice}
                className={className}
                prefix={min?.currency?.symbol}
                min={Number(min?.value)}
                max={Number(max?.value)}
            />
        </div>
    )
}

export default PriceRangSlider
