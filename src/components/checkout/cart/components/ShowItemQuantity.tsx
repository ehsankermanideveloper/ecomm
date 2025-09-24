import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem } from '@/redux/cart/cartSlice'
import { Add, Minus } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'

type ChangeQuantityActionType = {
    itemId: string
    qty: number
}

interface ShowItemQuantityProps {
    handleDeleteItem?: (itemId: string) => void
    product: CartItem
    className?: string
}

const ShowItemQuantity: FC<ShowItemQuantityProps> = ({
    handleDeleteItem = () => {},
    product,
    className,
}) => {
    const [qty, setQty] = useState(0)
    const { updateCartItemQuantity } = useCartActions()

    const handleUpdateQuantity = ({
        itemId,
        qty,
    }: {
        itemId: string
        qty: number
    }) => {
        updateCartItemQuantity.mutate({ itemId, qty })
    }
    useEffect(() => {
        if (!updateCartItemQuantity?.data?.success) setQty(product?.qty)
    }, [updateCartItemQuantity?.data?.success])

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

console.log({product})

    return (
        <div
            className={cn(
                'flex flex-row items-center justify-start font-semibold text-[#454545]',
                className
            )}
        >
            {/* {qty > 1 ? (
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
            )} */}

            <Button
                disabled={qty <= 1}
                data-testid="minus"
                onClick={() => qty > 1 && setQty((lastQty) => lastQty - 1)}
                className={cn(
                    `rounded-e-none border-grayscale-400 text-grayscale-950`,
                    qty > 1 ? '' : 'pointer-events-none text-grayscale-400'
                )}
                variant="outline"
                size="icon"
            >
                <Minus className="h-5 w-5" />
            </Button>
            <Button
                textLoading={false}
                loading={updateCartItemQuantity.isPending}
                data-testid="qty"
                variant="outline"
                size="icon"
                className="cursor-default rounded-none border-l-0 border-r-0 border-[#b0b0b0] text-sm hover:bg-white"
            >
                {qty}
            </Button>

            <Button
                disabled={product?.productInstance?.amount <= qty}
                className="rounded-s-none border-grayscale-400 text-grayscale-950"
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
