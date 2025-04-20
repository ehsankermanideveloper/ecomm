'use client'
import { cn } from '@/lib/utils'
import useFavorites from '@/queries/wishlists/useFavorites'
import { Heart } from 'iconsax-react'

interface indexProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

export default function WishlistIcon({
    className,
    variant = 'Outline',
}: indexProps) {
    const { data } = useFavorites()
    const count = data?.result?.length || 0
    return (
        <div className={cn('relative inline-block w-6', className)}>
            {count > 0 && (
                <div className="absolute -end-1.5 -top-1 z-10 flex aspect-square w-4 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                    {count}
                </div>
            )}

            <Heart variant={variant} />
        </div>
    )
}
