'use client'
import { Fragment, type FC } from 'react'
import Image from 'next/image'

import ShowPrice from '@/components/showPrice'
import ShowItemQuantity from '../cart/components/ShowItemQuantity'
import { Button } from '@/components/ui/button'
import { Trash } from 'iconsax-react'
import { useCartActions } from '@/queries/cart/useCart'

import { cn } from '@/lib/utils'
import { CartItem } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'

interface ShowItemPreViewProps {
    className?: string
    useActions?: typeof useCartActions
    items: CartItem[]|undefined
}

const ShowItemPreView: FC<ShowItemPreViewProps> = ({
    className,
    useActions = useCartActions,
}) => {
    const t = useTranslations()
    const { cart, updateCartItemQuantity, deleteItemFromCart } = useActions()

    const handleUpdateQuantity = ({
        itemId,
        qty,
    }: {
        itemId: string
        qty: number
    }) => {
        updateCartItemQuantity({ itemId, qty })
    }

    const handleDeleteItem = (itemId: string) => {
        deleteItemFromCart(itemId)
    }

    const renderProductItem = (product: CartItem) => (
        <div
            key={product?.id}
            className={cn(
                'grid w-full grid-cols-12 gap-2 rounded-3xl p-2 lg:gap-6',
                className
            )}
        >
            <Image
                className="col-span-2 my-auto h-auto w-full"
                src={
                    product?.productInstance?.product?.galleries?.[0]?.file
                        ?.link
                }
                alt={product?.productInstance?.product?.name || ''}
                priority={false}
                width={200}
                height={200}
            />
            <section className="col-span-10 mt-4 flex w-full flex-col gap-2">
                <div className="flex flex-col justify-between text-base font-bold text-base-black lg:text-lg">
                    <span className="flex flex-col">
                        <span className="max-w-[200px] truncate lg:max-w-[300px]">
                            {product?.productInstance?.title}
                        </span>
                        <span className="text-base font-light text-[#101622]">
                            {product?.productInstance?.product?.modelName}
                        </span>
                    </span>
                    <ShowPrice
                        price={product?.productInstance?.formattedPrice}
                    />
                </div>
            </section>

            <div className="col-span-12 flex w-full items-center justify-between text-lg">
                <span className="text-[#808080]">{t('quantity')}</span>
                <ShowItemQuantity
                    className="w-auto"
                    handleUpdateQuantity={handleUpdateQuantity}
                    product={product}
                    handleDeleteItem={handleDeleteItem}
                />
            </div>
        </div>
    )

    const product =
        cart?.cartItems?.[0]
    if (product) return renderProductItem(product)
    return <div className={className} />
}
export default ShowItemPreView
