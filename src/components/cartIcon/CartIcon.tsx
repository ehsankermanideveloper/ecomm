'use client'
import { cn } from '@/lib/utils'
import { useAppSelector } from '@/redux/store'
import { selectCart } from '@/redux/cart/cartSlice'
import { ShoppingCart } from 'iconsax-react'

interface indexProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

export default function CartIcon({
    className,
    variant = 'Outline',
}: indexProps) {
    const { cart } = useAppSelector(selectCart)
    const count = cart?.cartItems?.length || 0
    return (
        <div className={cn('relative inline-block w-6', className)}>
            {count > 0 && (
                <div className="absolute -end-1.5 -top-1 z-10 flex aspect-square w-4 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                    {count}
                </div>
            )}

            <ShoppingCart variant={variant} />
        </div>
    )
}
