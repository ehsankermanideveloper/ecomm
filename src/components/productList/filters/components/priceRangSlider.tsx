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
    const [maxInputValue, setMaxInputValue] = useState(() => String(maxVal))
    const [minInputValue, setMinInputValue] = useState(() => String(minVal))

    const priceRef = useRef(price)
    priceRef.current = price

    const maxInputValueRef = useRef(maxInputValue)
    maxInputValueRef.current = maxInputValue

    const minInputValueRef = useRef(minInputValue)
    minInputValueRef.current = minInputValue

    const applyToParent = useCallback(
        (r: Range) => {
            onChange(clampRange(r, minVal, maxVal))
        },
        [minVal, maxVal, onChange]
    )

    const maxDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const minDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const resolveMaxTo = useCallback(
        (maxPrice: number, fromPrice: number) => {
            if (maxPrice > maxVal) return maxVal
            if (maxPrice < fromPrice) return fromPrice + 1
            return maxPrice
        },
        [maxVal]
    )

    const commitMaxPrice = useCallback(
        (raw: string) => {
            const maxPrice = Number(raw)
            if (!Number.isFinite(maxPrice)) return

            const currentPrice = priceRef.current
            const nextTo = resolveMaxTo(maxPrice, currentPrice.from)
            const next = { ...currentPrice, to: nextTo }

            setPrice(next)
            setMaxInputValue(String(nextTo))
            applyToParent(next)
        },
        [applyToParent, resolveMaxTo]
    )

    const handleMaxInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const raw = e.target.value
            setMaxInputValue(raw)

            if (maxDebounceRef.current) clearTimeout(maxDebounceRef.current)
            maxDebounceRef.current = setTimeout(() => {
                maxDebounceRef.current = null
                commitMaxPrice(raw)
            }, 500)
        },
        [commitMaxPrice]
    )

    const handleMaxInputBlur = useCallback(() => {
        if (!maxDebounceRef.current) return

        clearTimeout(maxDebounceRef.current)
        maxDebounceRef.current = null
        commitMaxPrice(maxInputValueRef.current)
    }, [commitMaxPrice])

    const resolveMinFrom = useCallback(
        (minPrice: number, toPrice: number) => {
            if (minPrice < minVal) return minVal
            if (minPrice > toPrice) return toPrice - 1
            return minPrice
        },
        [minVal]
    )

    const commitMinPrice = useCallback(
        (raw: string) => {
            const minPrice = Number(raw)
            if (!Number.isFinite(minPrice)) return

            const currentPrice = priceRef.current
            const nextFrom = resolveMinFrom(minPrice, currentPrice.to)
            const next = { ...currentPrice, from: nextFrom }

            setPrice(next)
            setMinInputValue(String(nextFrom))
            applyToParent(next)
        },
        [applyToParent, resolveMinFrom]
    )

    const handleMinInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const raw = e.target.value
            setMinInputValue(raw)

            if (minDebounceRef.current) clearTimeout(minDebounceRef.current)
            minDebounceRef.current = setTimeout(() => {
                minDebounceRef.current = null
                commitMinPrice(raw)
            }, 500)
        },
        [commitMinPrice]
    )

    const handleMinInputBlur = useCallback(() => {
        if (!minDebounceRef.current) return

        clearTimeout(minDebounceRef.current)
        minDebounceRef.current = null
        commitMinPrice(minInputValueRef.current)
    }, [commitMinPrice])

    useEffect(() => {
        return () => {
            if (maxDebounceRef.current) clearTimeout(maxDebounceRef.current)
            if (minDebounceRef.current) clearTimeout(minDebounceRef.current)
        }
    }, [])

    useEffect(() => {
        if (maxDebounceRef.current) return
        setMaxInputValue(String(price.to))
    }, [price.to])

    useEffect(() => {
        if (minDebounceRef.current) return
        setMinInputValue(String(price.from))
    }, [price.from])

    useEffect(() => {
        const nf = from != null && Number.isFinite(from) ? from : minVal
        const nt = to != null && Number.isFinite(to) ? to : maxVal
        const next = clampRange({ from: nf, to: nt }, minVal, maxVal)
        setPrice((p) => (p.from === next.from && p.to === next.to ? p : next))
    }, [from, to, minVal, maxVal])

    const handleSliderCommit = useCallback(
        (r: Range) => {
            const next = clampRange(r, minVal, maxVal)
            setPrice(next)
            applyToParent(next)
        },
        [minVal, maxVal, applyToParent]
    )

    const handleInputFocus = useCallback(
        (e: React.FocusEvent<HTMLInputElement>) => {
            e.target.select()
        },
        []
    )

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-row justify-center gap-2">
                <InputWithActionButton
                    type="number"
                    value={maxInputValue}
                    icon={min?.currency?.symbol}
                    onChange={handleMaxInputChange}
                    onFocus={handleInputFocus}
                    onBlur={handleMaxInputBlur}
                />
                <InputWithActionButton
                    type="number"
                    value={minInputValue}
                    icon={min?.currency?.symbol}
                    onChange={handleMinInputChange}
                    onFocus={handleInputFocus}
                    onBlur={handleMinInputBlur}
                />
            </div>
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
