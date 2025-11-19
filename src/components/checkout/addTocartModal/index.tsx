'use client'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { CartData } from '@/redux/cart/cartSlice'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { Separator } from '@/components/ui/separator'
import ProductPreview from './ProductPreview'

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
        <section className="flex flex-col gap-5">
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

                <Link href={{ pathname: '/cart' }}>
                    <Button className="w-full text-sm font-semibold">
                        {t('checkout')} ({cartItems?.length})
                    </Button>
                </Link>

                <Link href={'/cart'}>
                    <Button
                        variant="outline"
                        className="w-full border-grayscale-300 text-sm font-semibold text-grayscale-700"
                    >
                        {t('cart-view')}
                    </Button>
                </Link>

                <Separator />
            </div>
        </section>
        // <div className="mt-auto flex flex-col justify-start gap-4">
        //     <div className="flex w-fit flex-row items-center justify-center rounded-full bg-success-50 p-2">
        //         <TickCircle
        //             size="2.5rem"
        //             variant="Outline"
        //             className="rounded-full bg-success-100 p-2 text-success-500"
        //         />
        //     </div>

        //     <p className="flex items-center gap-1.5 text-lg font-semibold text-grayscale-950">
        //         {t('addedToCart')}
        //     </p>

        //     {product && (
        //         <ShowItemPreView className="min-h-52 p-0" item={product} />
        //     )}

        //     <div className="flex flex-col gap-5 border-b border-[#DDDDDD] py-2">
        //         <div className="flex items-center justify-between text-lg">
        //             <span className="text-[#808080]">{t('subtotal')}</span>
        //             <span className="font-medium">
        //                 <ShowPrice price={summary?.subTotal} />
        //             </span>
        //         </div>

        //         <div className="flex items-center justify-between text-lg">
        //             <span className="text-[#808080]">{t('taxes')}</span>
        //             <span className="font-medium">
        //                 {t('checkout-calculated')}
        //             </span>
        //         </div>
        //     </div>

        //     <div className="flex items-center justify-between py-2">
        //         <span className="text-[#808080]">{t('total-estimated')}</span>
        //         <span>
        //             <ShowPrice
        //                 className="text-lg font-bold"
        //                 price={summary?.total}
        //             />
        //         </span>
        //     </div>

        //     <div className="flex flex-row justify-start gap-2 py-4">
        //         <Link href={'/cart'}>
        //             <Button variant="outline" className="">
        //                 {t('cart-view')}
        //             </Button>
        //         </Link>
        //         <Link href={{ pathname: '/cart' }}>
        //             <Button className="flex w-full items-center justify-center">
        //                 {t('checkout')} ({cartItems?.length})
        //             </Button>
        //         </Link>
        //     </div>
        // </div>
    )
}
