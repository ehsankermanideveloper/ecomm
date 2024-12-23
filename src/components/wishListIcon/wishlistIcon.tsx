'use client'
import { cn } from '@/lib/utils'
import useFavorites from '@/queries/wishlists/useFavorites'
import { Heart } from 'iconsax-react'
import type { FC } from 'react'

interface indexProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

const WishlistIcon: FC<indexProps> = ({ className, variant = 'Outline' }) => {
    const { data } = useFavorites()
    const favoriteList = data?.result
    return (
        <div className={cn('relative', className)}>
            {favoriteList?.length && favoriteList?.length > 0 && (
                <div className="absolute -end-1.5 -top-1 z-10 flex aspect-square w-4 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                    {favoriteList?.length ?? 0}
                </div>
            )}
            <Heart variant={variant} />
        </div>
    )
}
export default WishlistIcon
