'use client'
import Image from 'next/image'
import { Fragment, useState, type FC } from 'react'

import Modal2 from '@/components/modals/modal2'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem } from '@/redux/cart/cartSlice'
import { Trash } from 'iconsax-react'
import ShowItemQuantity from './components/ShowItemQuantity'

interface CartPageProps {
    className?: string
    useActions?: typeof useCartActions
}

const CartPage: FC<CartPageProps> = ({
    className,
    useActions = useCartActions,
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const { cart, deleteItemFromCart } = useActions()

    const handleDeleteItem = (itemId: string) => {
        deleteItemFromCart(itemId)
    }

    const renderProductItem = (product: CartItem) => (
        <Fragment key={product.id}>
            <div className="flex w-full gap-2 rounded-3xl border border-[#ECECEC] p-4 lg:gap-6">
                <Image
                    priority={false}
                    className="h-auto w-40"
                    src={
                        product?.productInstance?.product?.galleries?.[0]?.file
                            ?.link
                    }
                    alt={product?.productInstance?.product?.name as string}
                    width={200}
                    height={200}
                />
                <section className="col-span-8 mt-4 flex flex-1 flex-col gap-2">
                    <div className="flex flex-row items-start justify-between text-base font-bold text-grayscale-950 lg:text-2xl">
                        <Link
                            href={
                                `/product/${product?.productInstance?.product?.id}/${product?.productInstance?.slug}` as any
                            }
                        >
                            <span className="flex flex-col">
                                <span className="max-w-[10rem] truncate lg:max-w-[30rem]">
                                    {product?.productInstance?.title}
                                </span>
                                <span className="text-base font-light">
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
                        {product?.productInstance?.fieldsValue?.map((item) =>
                            item?.type === 'color' ? (
                                <div
                                    key={item?.id}
                                    className="flex flex-row items-center justify-start gap-1 text-sm font-normal text-[#888] lg:text-lg"
                                >
                                    {item?.field?.name}:
                                    {item?.type === 'color' ? (
                                        <span
                                            className="h-5 w-5 rounded-full"
                                            style={{
                                                backgroundColor: item?.value,
                                            }}
                                        ></span>
                                    ) : (
                                        <span className="font-medium text-[#070707]">
                                            {item?.value}
                                        </span>
                                    )}
                                </div>
                            ) : (
                                ''
                            )
                        )}
                    </div>
                    <div className="flex w-full flex-row justify-between">
                        <ShowItemQuantity product={product} />
                        <Modal2
                            open={isOpen}
                            trigger={
                                <Button
                                    data-testid="trash"
                                    className="border-[#b0b0b0]"
                                    variant="outline"
                                    size="icon"
                                    onClick={() => setIsOpen(true)}
                                >
                                    <Trash className="h-5 w-5 text-[#df5d54]" />
                                </Button>
                            }
                            modalName=""
                            className="h-auto max-w-[30rem]"
                            component={
                                <>
                                    <div className="absolute top-2 flex aspect-square w-12 items-center justify-center rounded-full bg-error-50">
                                        <div className="flex aspect-square w-8 items-center justify-center rounded-full bg-error-100">
                                            <Trash className="h-5 w-5 text-[#df5d54]" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-3 pt-10">
                                        <p className="text-lg font-semibold text-grayscale-950">
                                            Delete Product
                                        </p>
                                        <p className="text-sm text-grayscale-700">
                                            Are you sure you want to delete this
                                            product from your cart?
                                        </p>

                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                className="text-grayscale-700"
                                                onClick={() => {
                                                    setIsOpen(false)
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                className="text-white"
                                                onClick={() =>
                                                    handleDeleteItem(product.id)
                                                }
                                            >
                                                Delete Product
                                            </Button>
                                        </div>
                                    </div>
                                </>
                            }
                        />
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
