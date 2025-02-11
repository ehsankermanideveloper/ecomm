import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CartItem } from '@/redux/cart/cartSlice'
import { Add, Minus, Trash } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'

type ChangeQuantityActionType = {
    itemId: string
    qty: number
}

interface ShowItemQuantityProps {
    handleUpdateQuantity: (value: ChangeQuantityActionType) => void
    handleDeleteItem?: (itemId: string) => void
    product: CartItem
    className?: string
    isLoading?: boolean
}

const ShowItemQuantity: FC<ShowItemQuantityProps> = ({
    handleUpdateQuantity,
    handleDeleteItem = () => {},
    product,
    className,
    isLoading = false,
}) => {
    const [qty, setQty] = useState(0)

    useEffect(() => {
        setQty(product?.qty)
    }, [product?.qty])

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (product?.qty !== qty)
                handleUpdateQuantity({
                    itemId: product?.id,
                    qty,
                })
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    }, [qty])

    return (
        <div
            className={cn(
                'flex flex-row items-center justify-start font-semibold text-[#454545]',
                className
            )}
        >
            {qty > 1 ? (
                <Button
                    data-testid="minus"
                    onClick={() => qty > 1 && setQty((lastQty) => lastQty - 1)}
                    className="rounded-e-none border-[#b0b0b0]"
                    variant="outline"
                    size="icon"
                >
                    <Minus className="h-5 w-5" />
                </Button>
            ) : (
                <Button
                    data-testid="trash"
                    className="rounded-e-none border-[#b0b0b0]"
                    variant="outline"
                    size="icon"
                    onClick={() => handleDeleteItem(product?.id)}
                >
                    <Trash className="h-5 w-5 text-[#df5d54]" />
                </Button>
            )}
            <Button
                loading={isLoading}
                data-testid="qty"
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
                data-testid="add"
            >
                <Add className="h-5 w-5" />
            </Button>
        </div>
    )
}
export default ShowItemQuantity
