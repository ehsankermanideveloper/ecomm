'use client'

import { Dispatch, SetStateAction } from 'react'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { CartData } from '@/redux/cart/cartSlice'
import { Separator } from '@/components/ui/separator'
import ProductPreview from './ProductPreview'

type ModalAddToCart = CartData & {
    productInstanceId?: string
    setOpen: Dispatch<SetStateAction<boolean>>
}

export default function ModalAddToCart({
    cartItems,
    productInstanceId,
    setOpen,
}: ModalAddToCart) {
    const t = useTranslations()

    const product = cartItems?.filter(
        (item) => item.productInstanceId === productInstanceId
    )?.[0]

    return (
        <section className="flex flex-col gap-5 pb-20 lg:pb-0">
            <div className="flex flex-col gap-4 px-6">
                <div className="flex w-fit items-center justify-center rounded-full bg-success-50 p-3">
                    <TickCircle
                        size="2.5rem"
                        variant="Outline"
                        className="rounded-full bg-success-100 p-2 text-success-500"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t('addedToCart')}
                    </p>
                    <p className="text-sm text-grayscale-700">
                        {t('added-to-your-cart')}
                    </p>
                </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-5 px-6">
                {!!product && <ProductPreview product={product} />}

                <div className="fixed bottom-0 end-0 start-0 flex gap-2 bg-base-white p-4 shadow-sm lg:hidden">
                    <Button
                        asChild
                        variant="outline"
                        className="w-full border-grayscale-300 text-sm font-semibold text-grayscale-700"
                    >
                        <Link className="w-full" href={'/cart'}>
                            {t('cart-view')}
                        </Link>
                    </Button>

                    <Button
                        className="w-full text-sm font-semibold"
                        onClick={() => setOpen(false)}
                    >
                        {t('continue-buy')} ({cartItems?.length})
                    </Button>
                </div>

                <div className="hidden flex-col gap-5 lg:flex">
                    <Button asChild className="w-full text-sm font-semibold">
                        <Link href={{ pathname: '/cart' }}>
                            {t('checkout')} ({cartItems?.length})
                        </Link>
                    </Button>

                    <Button
                        asChild
                        variant="outline"
                        className="w-full border-grayscale-300 text-sm font-semibold text-grayscale-700"
                    >
                        <Link href={'/cart'}>
                            {t('cart-view')}
                        </Link>
                    </Button>
                </div>
            </div>
            <Separator />
        </section>
    )
}
