import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import ButtonModal from '../modal'
import { type ButtonAddToCart } from './type'

export default function ButtonAddToCart({
    className,
    productInstanceId,
}: ButtonAddToCart) {
    const { addToCart } = useCartActions()

    const handleAddToCart = () => {
        const result = addToCart({
            productInstanceId: productInstanceId,
            qty: 1,
        })
    }

    return (
        <ButtonModal
            onClick={handleAddToCart}
            // activeModal="addToCart"
            className={cn(
                'flex h-12 w-60 items-center justify-center rounded-xl bg-primary-600 text-lg font-semibold text-white',
                className
            )}
            style={{ boxShadow: '0px 8px 40px 0px #10182833' }}
            aria-label="add to cart"
        >
            Add to cart
        </ButtonModal>
    )
}
