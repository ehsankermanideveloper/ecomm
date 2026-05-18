'use client'

import { cn } from '@/lib/utils'
import { selectCart } from '@/redux/cart/cartSlice'
import { ShoppingCart } from 'iconsax-react'
import type { FC } from 'react'
import { useSelector } from 'react-redux'
import { Badge } from '../ui/badge'
import { useEffect, useState } from 'react'

interface ShoppingCartIconProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

const ShoppingCartIcon: FC<ShoppingCartIconProps> = ({
    className,
    variant = 'Outline',
}) => {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const cartData = useSelector(selectCart)
    const cart = cartData?.cart

    const count = cart?.cartItems?.length ?? 0

    return (
        <div className={cn('relative text-[#070707]', className)}>
            <ShoppingCart size="1.5rem" variant={variant} />

            {mounted && count > 0 && (
                <Badge className="absolute -end-0.5 -top-1 flex h-4 w-4 items-center justify-center bg-primary-600 p-0 text-[#ffffff]">
                    {count}
                </Badge>
            )}
        </div>
    )
}

export default ShoppingCartIcon
