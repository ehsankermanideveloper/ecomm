import { ShoppingCart } from 'iconsax-react'
import { Button } from '@/components/ui/button'

export default function ButtonAddToCart() {
    return (
        <Button className="w-50 flex h-12 flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white lg:w-full">
            <ShoppingCart />
            افزودن به سبد
        </Button>
    )
}
