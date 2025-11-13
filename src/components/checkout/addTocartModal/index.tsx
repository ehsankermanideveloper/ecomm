'use client'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { CartData } from '@/redux/cart/cartSlice'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import ShowItemPreView from './ShowItemPreView'

type ModalAddToCart = CartData & {
    productInstanceId?: string
}

export default function ModalAddToCart({
    summary,
    cartItems,
    productInstanceId,
}: ModalAddToCart) {
    const t = useTranslations()

    const product = cartItems?.filter(
        (item) => item.productInstanceId === productInstanceId
    )?.[0]

    return (
        <div className="mt-auto flex flex-col justify-start gap-4 overflow-y-auto px-4">
            <div className="flex w-fit flex-row items-center justify-center rounded-full bg-success-50 p-2">
                <TickCircle
                    size="2.5rem"
                    variant="Outline"
                    className="rounded-full bg-success-100 p-2 text-success-500"
                />
            </div>

            <p className="flex items-center gap-1.5 text-lg font-semibold text-grayscale-950">
                {t('addedToCart')}
            </p>

            {product && (
                <ShowItemPreView className="min-h-52 p-0" item={product} />
            )}

            <div className="flex flex-col gap-5 border-b border-[#DDDDDD] py-2">
                <div className="flex items-center justify-between text-lg">
                    <span className="text-[#808080]">{t('subtotal')}</span>
                    <span className="font-medium">
                        <ShowPrice price={summary?.subTotal} />
                    </span>
                </div>

                <div className="flex items-center justify-between text-lg">
                    <span className="text-[#808080]">{t('taxes')}</span>
                    <span className="font-medium">
                        {t('checkout-calculated')}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between py-2">
                <span className="text-[#808080]">{t('total-estimated')}</span>
                <span>
                    <ShowPrice
                        className="text-lg font-bold"
                        price={summary?.total}
                    />
                </span>
            </div>

            <div className="sticky bottom-0 left-0 right-0 z-30 flex w-full flex-row justify-start gap-2 bg-white py-4">
                <Link href={'/cart'}>
                    <Button variant="outline" className="">
                        {t('cart-view')}
                    </Button>
                </Link>
                <Link
                    //@ts-ignore
                    href={{ pathname: '/cart/address' }}
                >
                    <Button className="flex w-full items-center justify-center">
                        {t('checkout')} ({cartItems?.length})
                    </Button>
                </Link>
            </div>
        </div>
    )
}
