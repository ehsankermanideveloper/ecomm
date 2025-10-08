'use client'
import Star from '@/components/icons/star'
import { cn } from '@/lib/utils'

type Props = {
    rate: number
    className?: string
    sizeStar?: string | number
}

export default function ShowRate({
    rate,
    className,
    sizeStar,
}: Props) {
    return (
        <div
            className={cn(
                'flex items-center gap-1 text-xs font-medium',
                className
            )}
        >
            {[...Array(5)].map((_, index) => {
                const fullStars = Math.floor(rate)
                const decimal = rate % 1

                let color = '#fff'
                let stroke = '#C9D0D8'

                if (index < fullStars) {
                    color = '#FFC700'
                    stroke = '#C69B08'
                } else if (index === fullStars && decimal > 0) {
                    // Handle partial stars
                    color = '#FFC700'
                    stroke = '#C69B08'
                }

                return (
                    <Star
                        key={index}
                        color={color}
                        stroke={stroke}
                        size={sizeStar ?? '1rem'}
                        type="outline-2"
                    />
                )
            })}
        </div>
    )
}
