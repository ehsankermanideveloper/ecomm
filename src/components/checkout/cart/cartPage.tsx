'use client'
import Image from 'next/image'
import { Fragment, useEffect, type FC } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem, getCartData, selectCart } from '@/redux/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { Add, Minus, Trash } from 'iconsax-react'
import { Link } from '@/navigation'

interface CartPageProps {
    className?: string
    useActions?: typeof useCartActions // Optional injection for easier testing
}

const CartPage: FC<CartPageProps> = ({
    className,
    useActions = useCartActions,
}) => {
    const dispatch = useAppDispatch()
    const cartData = useAppSelector(selectCart)
    const cart = cartData?.cart
    const { updateCartItemQuantity, deleteItemFromCart } = useActions()

    useEffect(() => {
        dispatch(getCartData())
    }, [dispatch])

    const handleUpdateQuantity = ({
        itemId,
        type,
        qty,
    }: {
        type: 'add' | 'minus'
        itemId: string
        qty: number
    }) => {
        const newQty = type === 'add' ? qty + 1 : qty - 1
        if (type === 'minus' && qty <= 1) return
        updateCartItemQuantity({ itemId, qty: newQty })
    }

    const handleDeleteItem = (itemId: string) => {
        deleteItemFromCart(itemId)
    }

    const renderProductItem = (product: CartItem) => (
        <Fragment key={product.id}>
            <div className="grid w-full grid-cols-12 gap-2 rounded-3xl border border-[#ECECEC] p-4 lg:gap-6">
                <Image
                    className="col-span-4 h-auto w-full"
                    src={
                        product?.productInstance?.product?.galleries?.[0]?.file
                            ?.link
                    }
                    alt={product?.productInstance?.product?.name || ''}
                    width={200}
                    height={200}
                />
                <section className="col-span-8 mt-4 flex w-full flex-col gap-2">
                    <div className="flex flex-row justify-between text-base font-bold -tracking-[0.2rem] text-base-black lg:text-2xl">
                        <Link
                            href={`/product/${product.productInstance.product.id}/${product.productInstance.slug}`}
                        >
                            <span>
                                {product?.productInstance?.product?.name}
                                <span className="text-base font-light -tracking-[0.2rem] text-[#101622]">
                                    {
                                        product?.productInstance?.product
                                            ?.modelName
                                    }
                                </span>
                            </span>
                        </Link>
                        <span>{`$${product?.productInstance.price}`}</span>
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-[0.8125rem] font-normal text-[#c69b08] underline lg:text-lg">
                            {product?.productInstance?.store?.name}
                        </span>
                    </div>
                    <div>
                        {product?.productInstance?.fieldsValue?.map((item) => (
                            <div
                                key={item?.id}
                                className="flex flex-row justify-start gap-1 text-sm font-normal text-[#888] lg:text-lg"
                            >
                                {item?.field?.name}:
                                <span className="font-medium text-[#070707]">
                                    {item?.value}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex w-full flex-row justify-between">
                        <div className="flex flex-row items-center justify-start font-semibold text-[#454545]">
                            <Button
                                className="rounded-r-none border-[#b0b0b0]"
                                variant="outline"
                                size="icon"
                                data-testid="minus"
                                onClick={() =>
                                    handleUpdateQuantity({
                                        type: 'minus',
                                        itemId: product?.id,
                                        qty: product?.qty,
                                    })
                                }
                            >
                                <Minus className="h-5 w-5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="cursor-default rounded-none border-l-0 border-r-0 border-[#b0b0b0] text-sm hover:bg-white"
                            >
                                {product?.qty}
                            </Button>
                            <Button
                                data-testid="add"
                                className="rounded-l-none border-[#b0b0b0]"
                                variant="outline"
                                size="icon"
                                onClick={() =>
                                    handleUpdateQuantity({
                                        type: 'add',
                                        itemId: product?.id,
                                        qty: product?.qty,
                                    })
                                }
                            >
                                <Add className="h-5 w-5" />
                            </Button>
                        </div>
                        <div>
                            <Button
                                data-testid="trash"
                                className="border-[#b0b0b0]"
                                variant="outline"
                                size="icon"
                                onClick={() => handleDeleteItem(product.id)}
                            >
                                <Trash className="h-5 w-5 text-[#df5d54]" />
                            </Button>
                        </div>
                    </div>
                </section>
            </div>
        </Fragment>
    )

    return (
        <div className={cn('flex w-full flex-col gap-4', className)}>
            {cart?.cartItems?.map(renderProductItem)}
        </div>
    )
}

export default CartPage
