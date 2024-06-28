import { ShoppingCart } from 'iconsax-react'
import type { FC } from 'react'
import { Badge } from '../ui/badge'
import { cn } from '@/lib/utils'

interface indexProps {
    className?: string
    variant?: 'Bold' | 'Outline'
}

const ShoppingCartIcon: FC<indexProps> = ({
    className,
    variant = 'Outline',
}) => {
    return (
        <div className={cn('relative pr-2 text-[#070707]', className)}>
            <ShoppingCart size="24" variant={variant} />
            <Badge className="absolute -top-1 right-0 flex h-4 w-4 items-center justify-center bg-[#4a8ce7] p-0 text-[#ffffff]">
                1
            </Badge>
        </div>
    )
}
export default ShoppingCartIcon
