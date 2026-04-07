'use client'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import { useEffect, useRef, useState } from 'react'

import Slider from 'react-range-slider-input'
// @ts-ignore
import 'react-range-slider-input/dist/style.css'

export type Range = {
    from: number
    to: number
}

interface RangeSliderProps {
    min?: number
    max?: number
    from?: number
    to?: number
    onchange?: (value: Range) => void
    prefix?: string
    suffix?: string
    className?: string
}

const RangeSlider: FC<RangeSliderProps> = ({
    from,
    to,
    max = 100,
    min = 0,
    onchange = () => {},
    prefix = '',
    suffix = '',
    className,
}) => {
    const [value, setValue] = useState<[number, number]>([
        from ?? min,
        to ?? max,
    ])
    const valueRef = useRef(value)
    valueRef.current = value
    const price1 = useRef<HTMLSpanElement>(null)
    const price2 = useRef<HTMLSpanElement>(null)
    const sliderRef = useRef<HTMLDivElement>(null)
    const onchangeRef = useRef(onchange)
    onchangeRef.current = onchange

    useEffect(() => {
        setValue([from ?? min, to ?? max])
    }, [from, to, min, max])

    const commitValue = () => {
        const [v0, v1] = valueRef.current
        onchangeRef.current?.({ from: v0, to: v1 })
    }

    const handleInput = (next: [number, number]) => {
        setValue(next)
        valueRef.current = next
    }

    useEffect(() => {
        const updatePosition = () => {
            if (sliderRef.current && price1.current && price2.current) {
                const sliderWidth = sliderRef.current.clientWidth
                const span = max - min || 1
                const left1 = ((value[0] - min) / span) * sliderWidth
                const left2 = ((value[1] - min) / span) * sliderWidth

                price1.current.style.left = `${left1}px`
                price2.current.style.left = `${left2}px`
            }
        }

        updatePosition()
        window.addEventListener('resize', updatePosition)

        return () => {
            window.removeEventListener('resize', updatePosition)
        }
    }, [value, min, max])

    const showButtonMinValue = (): boolean => {
        const range = max - min

        if (value[1] - value[0] < range * 0.3) return true

        return false
    }

    return (
        <div
            className={cn(
                'relative mt-8 h-full w-full text-sm font-normal text-[#000]',
                className
            )}
        >
            <div ref={sliderRef} className="w-full">
                <Slider
                    id="price-range-slider"
                    min={min}
                    max={max}
                    step={1}
                    value={value}
                    onInput={handleInput}
                    onThumbDragEnd={commitValue}
                    onRangeDragEnd={commitValue}
                />
            </div>

            <span
                ref={price1}
                className={cn(
                    'absolute -top-9 z-10 -translate-x-1/2 transform rounded-md bg-primary-600 p-1 text-white',
                    showButtonMinValue() && 'top-3'
                )}
            >
                {`${prefix}${value[0]}${suffix}`}
            </span>
            <span
                ref={price2}
                className="absolute -top-9 z-10 -translate-x-1/2 transform rounded-md bg-primary-600 p-1 text-white"
            >
                {`${prefix}${value[1]}${suffix}`}
            </span>
        </div>
    )
}

export default RangeSlider
