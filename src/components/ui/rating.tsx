// components/ui/rating.tsx
import * as React from 'react'
import { cn } from '@/lib/utils'

type RatingProps = {
    value: number
    onChange?: (value: number) => void
    max?: number
    readOnly?: boolean
    className?: string
    size?: number
}

function CustomStar({
    size,
    style,
    className,
}: {
    size: number
    style?: React.CSSProperties
    className?: string
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 20 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M11.4421 3.42813L12.9087 6.36146C13.1087 6.76979 13.6421 7.16146 14.0921 7.23646L16.7504 7.67812C18.4504 7.96146 18.8504 9.19479 17.6254 10.4115L15.5587 12.4781C15.2087 12.8281 15.0171 13.5031 15.1254 13.9865L15.7171 16.5448C16.1837 18.5698 15.1087 19.3531 13.3171 18.2948L10.8254 16.8198C10.3754 16.5531 9.63375 16.5531 9.17541 16.8198L6.68375 18.2948C4.90041 19.3531 3.81708 18.5615 4.28375 16.5448L4.87541 13.9865C4.98375 13.5031 4.79208 12.8281 4.44208 12.4781L2.37541 10.4115C1.15875 9.19479 1.55041 7.96146 3.25041 7.67812L5.90875 7.23646C6.35041 7.16146 6.88375 6.76979 7.08375 6.36146L8.55041 3.42813C9.35041 1.83646 10.6504 1.83646 11.4421 3.42813Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={style}
            />
        </svg>
    )
}

export function Rating({
    value,
    onChange,
    max = 5,
    readOnly = false,
    className,
    size = 20,
}: RatingProps) {
    const uniqueId = React.useId()
    const [hoverValue, setHoverValue] = React.useState<number | null>(null)

    const handleClick = (index: number) => {
        if (readOnly || !onChange) return
        onChange(index)
    }

    const handleMouseEnter = (index: number) => {
        if (readOnly) return
        setHoverValue(index)
    }

    const handleMouseLeave = () => {
        if (readOnly) return
        setHoverValue(null)
    }

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLButtonElement>,
        index: number
    ) => {
        if (readOnly || !onChange) return
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onChange(index)
        }
    }

    const getStarFill = (starIndex: number) => {
        const currentValue = hoverValue !== null ? hoverValue : value
        const reversedIndex = max - starIndex - 1
        const difference = currentValue - reversedIndex

        if (difference >= 1) return 100
        if (difference <= 0) return 0
        return difference * 100
    }

    return (
        <>
            <svg width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                    {Array.from({ length: max }).map((_, i) => {
                        const fillPercent = getStarFill(i)
                        return (
                            <linearGradient
                                key={`gradient-${uniqueId}-${i}`}
                                id={`star-gradient-${uniqueId}-${i}`}
                                x1="100%"
                                y1="0%"
                                x2="0%"
                                y2="0%"
                            >
                                <stop
                                    offset={`${fillPercent}%`}
                                    stopColor="#FFC700"
                                />
                                <stop
                                    offset={`${fillPercent}%`}
                                    stopColor="#FFF"
                                />
                            </linearGradient>
                        )
                    })}
                </defs>
            </svg>

            <div
                className={cn(
                    'flex flex-row-reverse items-center gap-1',
                    className
                )}
            >
                {Array.from({ length: max }).map((_, i) => {
                    const index = i + 1
                    const fillPercent = getStarFill(i)

                    const commonProps = {
                        key: index,
                        type: 'button' as const,
                        onClick: () => handleClick(index),
                        onMouseEnter: () => handleMouseEnter(index),
                        onMouseLeave: handleMouseLeave,
                        onKeyDown: (
                            e: React.KeyboardEvent<HTMLButtonElement>
                        ) => handleKeyDown(e, index),
                        'aria-label': `${index} star`,
                        'aria-pressed': Math.floor(value) === index,
                        className: cn(
                            'flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm',
                            !readOnly && 'cursor-pointer'
                        ),
                    }

                    const starStyle = {
                        fill: `url(#star-gradient-${uniqueId}-${i})`,
                        stroke: fillPercent > 0 ? '#C69B08' : '#C9D0D8',
                    }

                    return readOnly ? (
                        <span
                            key={index}
                            className="flex items-center justify-center"
                        >
                            <CustomStar size={size} style={starStyle} />
                        </span>
                    ) : (
                        <button {...commonProps}>
                            <CustomStar size={size} style={starStyle} />
                        </button>
                    )
                })}
            </div>
        </>
    )
}
