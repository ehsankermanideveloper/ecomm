'use client'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import { Fragment, useEffect, useRef, useState } from 'react'
// @ts-ignore
import Slider from 'react-range-slider-input'
import 'react-range-slider-input/dist/style.css'

interface RangeSliderWithCustomStepsProps {
    min?: number
    max?: number
    steps: string[]
    onchange?: (value: string[]) => void
    prefix?: string
    suffix?: string
    className?: string
}

const RangeSliderWithCustomSteps: FC<RangeSliderWithCustomStepsProps> = ({
    steps = [],
    onchange = () => {},

    className,
}) => {
    const [value, setValue] = useState([0, steps.length - 1])
    const sliderRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        onchange([])
    }, [value])

    const thumb = ({ index, left }: { left: string; index: number }) => (
        <svg
            onClick={() => handleClick(index)}
            className={cn(`absolute -top-2 z-10 cursor-pointer`)}
            style={{ left }}
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 22 22"
            fill="none"
        >
            <g filter="url(#filter0_d_275_59103)">
                <circle cx="11" cy="9" r="6" fill="white" />
                <circle
                    cx="11"
                    cy="9"
                    r="6.5"
                    stroke="black"
                    stroke-opacity="0.1"
                />
            </g>
            <defs>
                <filter
                    id="filter0_d_275_59103"
                    x="0"
                    y="0"
                    width="22"
                    height="22"
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                >
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                    />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="2" />
                    <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
                    />
                    <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_275_59103"
                    />
                    <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect1_dropShadow_275_59103"
                        result="shape"
                    />
                </filter>
            </defs>
        </svg>
    )

    const handleClick = (index: number) => {
        if (
            index < value[0] ||
            (index < value[1] &&
                index > value[0] &&
                value[1] - index > index - value[0])
        )
            setValue([index, value[1]])
        if (
            index > value[1] ||
            (index < value[1] &&
                index > value[0] &&
                value[1] - index <= index - value[0])
        )
            setValue([value[0], index])
    }
    return (
        <div
            className={cn(
                'relative h-full w-full pb-5 text-sm font-normal text-[#000]',
                className
            )}
        >
            <div ref={sliderRef}>
                <Slider
                    id="fulfillmentSpeed-range-slider"
                    min={0}
                    max={steps.length - 1}
                    steps={1}
                    //@ts-ignore
                    value={value}
                    onInput={setValue}
                />
            </div>

            {steps.map((step, index) => {
                const left = `${(index * 100) / (steps.length - 1) - 4}%`
                return (
                    <Fragment key={index}>
                        {thumb({ index, left })}

                        <span
                            key={index}
                            className={cn(
                                `absolute top-3 z-10 -translate-x-1/2 transform text-black`
                            )}
                            style={{ left }}
                        >
                            {`${step}`}
                        </span>
                    </Fragment>
                )
            })}
        </div>
    )
}

export default RangeSliderWithCustomSteps
