'use client'
import Image from 'next/image'
import { Fragment, useEffect, type FC } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { getCartData, selectCart } from '@/redux/cart/cartSlice'
import { useAppDispatch } from '@/redux/store'
import { Add, Minus, Trash } from 'iconsax-react'
import { useSelector } from 'react-redux'
import { Link } from '@/navigation'

interface CartPageProps {
    className?: string
}

const CartPage: FC<CartPageProps> = ({ className }) => {
    const dispatch = useAppDispatch()
    const { cart, error, isLoading } = useSelector(selectCart)
    const { updateCartItemQuantity, deleteItemFromCart } = useCartActions()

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
        if (type === 'add') updateCartItemQuantity({ itemId, qty: qty + 1 })
        else if (type === 'minus' && qty > 1)
            updateCartItemQuantity({ itemId, qty: qty - 1 })
    }

    const handleDeleteItem = ({ itemId }: { itemId: string }) => {
        deleteItemFromCart(itemId)
    }

    return (
        <div className={cn('flex w-full flex-col gap-4', className)}>
            {cart?.cartItems?.map((product) => (
                <Fragment key={product.id}>
                    <div className="grid w-full grid-cols-12 gap-2 rounded-3xl border border-[#ECECEC] p-4 lg:gap-6">
                        <Image
                            className="col-span-4 h-auto w-full"
                            src={
                                product?.productInstance?.product
                                    ?.galleries?.[0]?.file?.link
                            }
                            alt=""
                            width={200}
                            height={200}
                        />
                        <section className="col-span-8 mt-4 flex w-full flex-col gap-2">
                            <div className="flex flex-row justify-between text-base font-bold -tracking-[0.32px] text-[#070707] lg:text-2xl">
                                <Link href={`/product/${product.productInstance.product.id}/${product.productInstance.slug}`}>
                                <span>
                                    {product?.productInstance?.product?.name}
                                    <span className="text-base font-light -tracking-[0.32px] text-[#101622]">
                                        {
                                            product?.productInstance?.product
                                            ?.modelName
                                        }
                                    </span>
                                </span>
                                        </Link>
                                <span>
                                    {`$${product?.productInstance.price}`}
                                </span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-[13px] font-normal text-[#c69b08] underline lg:text-lg">
                                    {product?.productInstance?.store?.name}
                                </span>
                                {/* <span className="text-xs font-medium text-[#888] line-through lg:text-lg">
                                    {product.price.regular_price.value}
                                </span> */}
                            </div>
                            <div>
                                {product?.productInstance?.fieldsValue?.map(
                                    (item) => (
                                        <div
                                            key={item?.id}
                                            className="flex flex-row justify-start gap-1 text-sm font-normal text-[#888] lg:text-lg"
                                        >
                                            {item?.field?.name}:
                                            <span className="font-medium text-[#070707]">
                                                {item?.value}
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                            <div className="flex w-full flex-row justify-between">
                                <div className="flex flex-row items-center justify-start font-semibold text-[#454545]">
                                    <Button
                                        className="rounded-r-none border-[#b0b0b0]"
                                        variant="outline"
                                        size="icon"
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
                                        className="border-[#b0b0b0]"
                                        variant="outline"
                                        size="icon"
                                        onClick={() =>
                                            handleDeleteItem({
                                                itemId: product.id,
                                            })
                                        }
                                    >
                                        <Trash className="h-5 w-5 text-[#df5d54]" />
                                    </Button>
                                </div>
                            </div>
                        </section>
                    </div>
                </Fragment>
            ))}
        </div>
    )
}
export default CartPage
