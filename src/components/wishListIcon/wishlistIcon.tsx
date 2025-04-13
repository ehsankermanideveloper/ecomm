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
    const { data, isPending } = useFavorites()

    return (
        <div className={cn('relative', className)}>
            {!isPending && data?.result && data?.result?.length > 0 && (
                <div className="absolute -end-1.5 -top-1 z-10 flex aspect-square w-4 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                    {data?.result?.length}
                </div>
            )}

            <Heart variant={variant} />
        </div>
    )
}
