'use client'
import Divider from '@/components/divider'
import { SuggestedInstanceProps } from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { ShieldTick, TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FaRegCircleCheck } from 'react-icons/fa6'
import { LiaUserCheckSolid } from 'react-icons/lia'
import ButtonAddToCart from '../../buttons/addToCart'

type CardSellerProps = SuggestedInstanceProps & {
    className?: string
}

export default function CardSeller({
    formattedPrice,
    store,
    id,
    className,
}: CardSellerProps) {
    const t = useTranslations()

    const { isDesktop } = useResponsive()

    return (
        <div
            className={cn(
                'grid grid-cols-12 gap-5 rounded-3xl border border-grayscale-200 p-4 text-sm text-grayscale-950 lg:gap-0',
                className
            )}
        >
            <section className="col-span-12 flex flex-row items-center justify-start gap-4 lg:col-span-2">
                <LiaUserCheckSolid size={32} />
                <p className="flex flex-col items-start justify-start gap-1">
                    <span className="flex flex-row items-center justify-start font-bold">
                        {store?.name}
                    </span>
                    <span className="flex flex-row items-center justify-start gap-1 text-xs text-success-600">
                        <FaRegCircleCheck size={14} />
                        احراز هویت شده
                    </span>
                </p>
            </section>

            <section className="col-span-12 flex flex-row items-center justify-between lg:col-span-6">
                <Divider direction="vertical" className="hidden lg:flex" />
                <div className="flex flex-col items-start justify-start gap-2 lg:flex-row lg:items-center lg:justify-center lg:gap-8">
                    <section className="flex flex-row items-center justify-start gap-4 text-sm text-grayscale-700">
                        <ShieldTick className="" />
                        تضمین کیفیت و اصالت کالا
                    </section>
                    <section className="flex flex-row items-center justify-start gap-4 text-sm text-grayscale-700">
                        <TruckFast />
                        ارسال قاصد اکسپرس{' '}
                    </section>
                </div>
                <Divider direction="vertical" className="hidden lg:flex" />
            </section>
            <section className="col-span-12 flex flex-col items-end justify-around gap-4 lg:col-span-4 lg:flex-row lg:items-center">
                <ShowPrice
                    price={formattedPrice}
                    className="text-base font-semibold"
                />

                <ButtonAddToCart
                    className="h-10 w-full lg:max-w-56"
                    productInstanceId={id}
                />
            </section>
        </div>
    )
}
