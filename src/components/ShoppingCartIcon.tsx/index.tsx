import { ShoppingCart } from 'iconsax-react'
import type { FC } from 'react'
import { Badge } from '../ui/badge'
import { cn } from '@/lib/utils'
import { selectCart } from '@/redux/cart/cartSlice'
import { useSelector } from 'react-redux'

interface indexProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

const ShoppingCartIcon: FC<indexProps> = ({
    className,
    variant = 'Outline',
}) => {
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart

    if (cart?.cartItems?.length && cart?.cartItems?.length > 0)
        return (
            <div className={cn('relative pr-2 text-[#070707]', className)}>
                <ShoppingCart size="1.5rem" variant={variant} />

                <Badge className="absolute -end-0.5 -top-1 flex h-4 w-4 items-center justify-center bg-[#4a8ce7] p-0 text-[#ffffff]">
                    {cart?.cartItems?.length}
                </Badge>
            </div>
        )
    return (
        <div className={cn('relative pr-2 text-[#070707]', className)}>
            <ShoppingCart size="1.5rem" variant={variant} />
        </div>
    )
}
export default ShoppingCartIcon
