'use client'
import Image from 'next/image'
import { type FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { useCartActions } from '@/queries/cart/useCart'
import ShowItemQuantity from '../cart/components/ShowItemQuantity'

import { cn } from '@/lib/utils'
import { CartItem } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'
import ShowItemProperties from '../cart/components/ShowItemProperties'

interface ShowItemPreViewProps {
    className?: string
    useActions?: typeof useCartActions
    item: CartItem
}

const ShowItemPreView: FC<ShowItemPreViewProps> = ({
    className,
    useActions = useCartActions,
    item,
}) => {
    const t = useTranslations()
    const { deleteItemFromCart } = useActions()

    const handleDeleteItem = (itemId: string) => {
        deleteItemFromCart?.mutateAsync(itemId)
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
                   loading="lazy"
                className="col-span-2 my-auto h-auto w-full"
                src={product?.productInstance?.gallery?.[0]?.file?.link ?? ''}
                alt={`${product?.productInstance?.product?.name}  ${t('code')} ${product?.productInstance?.product?.code}` || ''}
                priority={false}
                width={200}
                height={200}
            />
            <section className="col-span-10 mt-4 flex w-full flex-col gap-2">
                <div className="flex flex-col justify-between gap-1 text-base font-bold text-base-black lg:text-lg">
                    <span className="flex flex-col">
                        <span className="max-w-[200px] truncate lg:max-w-[300px] font-yakanEnNum ">
                            {`${product?.productInstance?.product?.name}  ${t('code')} ${product?.productInstance?.product?.code}`}
                        </span>
                        {/* <span className="text-base font-light text-[#101622]">
                            {product?.productInstance?.product?.modelName}
                        </span> */}
                    </span>
                    <ShowItemProperties
                        fieldsValue={product?.productInstance?.fieldsValue}
                    />
                    <ShowPrice
                        price={product?.productInstance?.formattedPrice}
                    />
                </div>
            </section>

            <div className="col-span-12 flex w-full items-center justify-between text-lg">
                <span className="text-[#808080]">{t('quantity')}</span>
                <ShowItemQuantity
                    className="w-auto"
                    product={product}
                    handleDeleteItem={handleDeleteItem}
                />
            </div>
        </div>
    )

    if (item) return renderProductItem(item)
    return <div className={className} />
}
export default ShowItemPreView
