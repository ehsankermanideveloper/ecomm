import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import RangeSlider, { Range } from '@/components/rangeSlider.tsx'
import { FilterPrice } from '@/queries/productList/getProductList'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { FC } from 'react'

interface PriceRangSliderProps {
    min: FilterPrice
    max: FilterPrice
    from?: number
    to?: number
    className?: string
    onChange?: (price: Range) => void
}

const clampRange = (r: Range, minVal: number, maxVal: number): Range => {
    let from = Math.max(minVal, Math.min(r.from, maxVal))
    let to = Math.min(maxVal, Math.max(r.to, minVal))
    if (from > to) {
        ;[from, to] = [to, from]
    }
    return { from, to }
}

const PriceRangSlider: FC<PriceRangSliderProps> = ({
    min,
    max,
    from,
    to,
    className,
    onChange = () => {},
}) => {
    const minVal = Number(min?.value)
    const maxVal = Number(max?.value)

    const [price, setPrice] = useState<Range>(() =>
        clampRange({ from: minVal, to: maxVal }, minVal, maxVal)
    )

    const applyToParent = useCallback(
        (r: Range) => {
            onChange(clampRange(r, minVal, maxVal))
        },
        [minVal, maxVal, onChange]
    )

    const inputDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const scheduleApplyFromInput = useCallback(
        (r: Range) => {
            if (inputDebounceRef.current) clearTimeout(inputDebounceRef.current)
            inputDebounceRef.current = setTimeout(() => {
                inputDebounceRef.current = null
                applyToParent(r)
            }, 300)
        },
        [applyToParent]
    )

    useEffect(() => {
        return () => {
            if (inputDebounceRef.current) clearTimeout(inputDebounceRef.current)
        }
    }, [])

    useEffect(() => {
        const nf =
            from != null && Number.isFinite(from) ? from : minVal
        const nt = to != null && Number.isFinite(to) ? to : maxVal
        const next = clampRange({ from: nf, to: nt }, minVal, maxVal)
        setPrice((p) =>
            p.from === next.from && p.to === next.to ? p : next
        )
    }, [from, to, minVal, maxVal])

    const handleSliderCommit = useCallback(
        (r: Range) => {
            const next = clampRange(r, minVal, maxVal)
            setPrice(next)
            applyToParent(next)
        },
        [minVal, maxVal, applyToParent]
    )

    const handleSetMaxPrice = (maxPrice: number) => {
        setPrice((lastPrice) => {
            let nextTo = lastPrice.to
            if (maxPrice > maxVal) nextTo = maxVal
            else if (maxPrice < lastPrice.from)
                nextTo = lastPrice.from + 1
            else nextTo = maxPrice
            const next = { ...lastPrice, to: nextTo }
            queueMicrotask(() => scheduleApplyFromInput(next))
            return next
        })
    }

    const handleSetMinPrice = (minPrice: number) => {
        setPrice((lastPrice) => {
            let nextFrom = lastPrice.from
            if (minPrice < minVal) nextFrom = minVal
            else if (minPrice > lastPrice.to)
                nextFrom = lastPrice.to - 1
            else nextFrom = minPrice
            const next = { ...lastPrice, from: nextFrom }
            queueMicrotask(() => scheduleApplyFromInput(next))
            return next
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
                onchange={handleSliderCommit}
                className={className}
                prefix={min?.currency?.symbol}
                min={minVal}
                max={maxVal}
            />
        </div>
    )
}

export default PriceRangSlider
