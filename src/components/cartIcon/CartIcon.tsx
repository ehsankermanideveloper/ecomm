'use client'
import { cn } from '@/lib/utils'
import store from '@/redux/store'
import { selectCart } from '@/redux/cart/cartSlice'
import { ShoppingCart } from 'iconsax-react'
import { useEffect, useState } from 'react'

interface indexProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

export default function CartIcon({
    className,
    variant = 'Outline',
}: indexProps) {
    const [count, setCount] = useState(0)

    useEffect(() => {
        const updateCount = () => {
            try {
                if (store && typeof store.getState === 'function') {
                    const state = store.getState()
                    const cartData = selectCart(state)
                    setCount(cartData?.cart?.cartItems?.length || 0)
                } else {
                    setCount(0)
                }
            } catch (error) {
                setCount(0)
            }
        }

        updateCount()

        // Subscribe to store changes
        let unsubscribe: (() => void) | undefined
        try {
            if (store && typeof store.subscribe === 'function') {
                unsubscribe = store.subscribe(updateCount)
            }
        } catch (error) {
            // Store not ready
        }

        return unsubscribe
    }, [])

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
