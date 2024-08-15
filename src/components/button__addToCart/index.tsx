import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import ButtonModal from '../button__modal'
import { type ButtonAddToCart } from './type'
import { selectCart } from '@/redux/cart/cartSlice'
import { useSelector } from 'react-redux'

export default function ButtonAddToCart({
    className,
    productInstanceId,
}: ButtonAddToCart) {
    const { addToCart, isCartLoading } = useCartActions()
    const { isLoading } = useSelector(selectCart)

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
                'flex h-12 w-60 items-center justify-center rounded-xl bg-[#3570DB] text-lg font-semibold text-white',
                className
            )}
            style={{ boxShadow: '0px 8px 40px 0px #10182833' }}
            aria-label="add to cart"
        >

            Add to cart
        </ButtonModal>
    )
}
