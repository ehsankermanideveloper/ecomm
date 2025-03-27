'use client'
import Image from 'next/image'
import { useState, type FC } from 'react'

import Modal2 from '@/components/modals/modal2'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem } from '@/redux/cart/cartSlice'
import { Shop, Trash } from 'iconsax-react'
import ShowItemQuantity from './components/ShowItemQuantity'

interface CartPageProps {
    className?: string
    useActions?: typeof useCartActions
}

const CartPage: FC<CartPageProps> = ({
    className,
    useActions = useCartActions,
}) => {
    const { cart, deleteItemFromCart } = useActions()
    const [productId, setProductId] = useState<string | undefined>()

    const RenderProductItem = (product: CartItem) => (
        <div className="flex w-full gap-2 pb-4 lg:gap-6 border-b last:border-none">
            <Image
                priority={false}
                className="h-40 w-40 rounded-2xl border"
                src={
                    product?.productInstance?.product?.galleries?.[0]?.file
                        ?.link
                }
                alt={product?.productInstance?.product?.name as string}
                width={200}
                height={200}
            />
            <section className="col-span-8 flex flex-1 flex-col items-start gap-2 lg:pe-10">
                <div className="flex flex-row items-start justify-between text-base font-bold text-grayscale-950 lg:text-xl">
                    <Link
                        href={
                            `/product/${product?.productInstance?.product?.id}/${product?.productInstance?.slug}` as any
                        }
                    >
                        <span className="flex flex-col">
                            <span className="max-w-[10rem] truncate lg:max-w-[30rem]">
                                {product?.productInstance?.title}
                            </span>
                            {/* <span className="text-base font-light">
                                    {
                                        product?.productInstance?.product
                                            ?.modelName
                                    }
                                </span> */}
                        </span>
                    </Link>
                    <ShowPrice
                        data-testid="productPrice"
                        price={product?.productInstance?.formattedPrice}
                    />
                </div>

                <div className="inline-flex gap-1 rounded-lg bg-grayscale-100 px-2 py-1 text-grayscale-950">
                    <Shop variant="Outline" size={16} />
                    <span className="text-xs font-semibold">
                        {product?.productInstance?.store?.name}
                    </span>
                </div>

                <div className="flex w-full items-center justify-between">
                    {product?.productInstance?.fieldsValue?.map((item) =>
                        item?.type === 'color' ? (
                            <div
                                key={item?.id}
                                className="flex flex-row items-center justify-start gap-1 text-sm font-normal text-[#888] lg:text-lg"
                            >
                                {item?.field?.name}:
                                {item?.type === 'color' ? (
                                    <>
                                        <span
                                            className="h-5 w-5 rounded-full"
                                            style={{
                                                backgroundColor: item?.value,
                                            }}
                                        />{' '}
                                        <span className="font-medium text-grayscale-950">
                                            {item?.option?.name}
                                        </span>
                                    </>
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
                    <p className="flex items-center gap-2 text-lg">
                        <span>
                            {product?.productInstance?.currency?.symbol}
                        </span>
                        <span>{product?.productInstance?.price}</span>
                    </p>
                </div>
                <div className="flex w-full flex-row lg:flex-row-reverse justify-between">
                    <Button
                        data-testid="trash"
                        className="border"
                        variant="outline"
                        size="icon"
                        onClick={() => {
                            setProductId(product.id)
                        }}
                    >
                        <Trash className="h-5 w-5 text-error-600" />
                    </Button>
                    <ShowItemQuantity product={product} />
                </div>
            </section>
        </div>
    )

    return (
        <>
            <div className={cn('w-full space-y-4 divide-y pb-4', className)}>
                {cart?.cartItems?.map((product) => (
                    <RenderProductItem key={product.id} {...product} />
                ))}
            </div>

            <Modal2
                open={productId ? true : false}
                onClose={() => setProductId(undefined)}
                trigger=""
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
                                Are you sure you want to delete this product
                                from your cart?
                            </p>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    className="text-grayscale-700"
                                    onClick={() => {
                                        setProductId(undefined)
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="destructive"
                                    className="text-white"
                                    onClick={() => {
                                        if (productId)
                                            deleteItemFromCart(productId).then(
                                                (res) => {
                                                    if (res.success)
                                                        setProductId(undefined)
                                                }
                                            )
                                    }}
                                >
                                    Delete Product
                                </Button>
                            </div>
                        </div>
                    </>
                }
            />
        </>
    )
}

export default CartPage
