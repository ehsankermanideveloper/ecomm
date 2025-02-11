'use client'
import Image from 'next/image'
import { Fragment, type FC } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem } from '@/redux/cart/cartSlice'
import { Trash } from 'iconsax-react'
import ShowItemQuantity from './components/ShowItemQuantity'
import ShowPrice from '@/components/showPrice'

interface CartPageProps {
    className?: string
    useActions?: typeof useCartActions
}

const CartPage: FC<CartPageProps> = ({
    className,
    useActions = useCartActions,
}) => {
    const { cart, updateCartItemQuantity, deleteItemFromCart } = useActions()

    const handleUpdateQuantity = ({
        itemId,
        qty,
    }: {
        itemId: string
        qty: number
    }) => {
        updateCartItemQuantity.mutate({ itemId, qty })
    }

    const handleDeleteItem = (itemId: string) => {
        deleteItemFromCart(itemId)
    }

    const renderProductItem = (product: CartItem) => (
        <Fragment key={product.id}>
            <div className="grid w-full grid-cols-12 gap-2 rounded-3xl border border-[#ECECEC] p-4 lg:gap-6">
                <Image
                    priority={false}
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
                    <div className="flex flex-row justify-between text-base font-bold text-base-black lg:text-2xl">
                        <Link
                            // @ts-expect-error
                            href={`/product/${product.productInstance.product.id}/${product.productInstance.slug}`}
                        >
                            <span className="flex flex-col">
                                <span className="max-w-[10rem] truncate lg:max-w-[30rem]">
                                    {product?.productInstance?.title}
                                </span>
                                <span className="text-base font-light text-[#101622]">
                                    {
                                        product?.productInstance?.product
                                            ?.modelName
                                    }
                                </span>
                            </span>
                        </Link>
                        <ShowPrice
                            data-testid="productPrice"
                            price={product?.productInstance?.formattedPrice}
                        />
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-[0.8125rem] font-normal text-[#c69b08] lg:text-lg">
                            {product?.productInstance?.store?.name}
                        </span>
                    </div>
                    <div>
                        {product?.productInstance?.fieldsValue?.map((item) => (
                            <div
                                key={item?.id}
                                className="flex flex-row items-center justify-start gap-1 text-sm font-normal text-[#888] lg:text-lg"
                            >
                                {item?.field?.name}:
                                {item?.type === 'color' ? (
                                    <span
                                        className="h-5 w-5 rounded-full"
                                        style={{ backgroundColor: item?.value }}
                                    ></span>
                                ) : (
                                    <span className="font-medium text-[#070707]">
                                        {item?.value}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex w-full flex-row justify-between">
                        <ShowItemQuantity
                            isLoading={updateCartItemQuantity.isPending}
                            handleUpdateQuantity={handleUpdateQuantity}
                            product={product}
                        />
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
