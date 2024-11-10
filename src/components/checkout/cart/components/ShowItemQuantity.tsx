import { Button } from '@/components/ui/button'
import { CartItem } from '@/redux/cart/cartSlice'
import { Add, Minus } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'

type ChangeQuantityActionType = {
    itemId: string
    qty: number
}

interface ShowItemQuantityProps {
    handleUpdateQuantity: (value: ChangeQuantityActionType) => void
    product: CartItem
}

const ShowItemQuantity: FC<ShowItemQuantityProps> = ({
    handleUpdateQuantity,
    product,
}) => {
    const [qty, setQty] = useState(0)

    useEffect(() => {
        setQty(product.qty)
    }, [product.qty])

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (product.qty !== qty)
                handleUpdateQuantity({
                    itemId: product?.id,
                    qty,
                })
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    }, [qty])

    return (
        <div className="flex flex-row items-center justify-start font-semibold text-[#454545]">
            <Button
                onClick={() => qty > 1 && setQty((lastQty) => lastQty - 1)}
                className="rounded-e-none border-[#b0b0b0]"
                variant="outline"
                size="icon"
            >
                <Minus className="h-5 w-5" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="cursor-default rounded-none border-l-0 border-r-0 border-[#b0b0b0] text-sm hover:bg-white"
            >
                {qty}
            </Button>

            <Button
                className="rounded-s-none border-[#b0b0b0]"
                variant="outline"
                size="icon"
                onClick={() => setQty((lastQty) => lastQty + 1)}
            >
                <Add className="h-5 w-5" />
            </Button>
        </div>
    )
}
export default ShowItemQuantity
