import { useTranslations } from 'next-intl'
import { FC } from 'react'

import ButtonAddToCart from '@/components/buttons/addToCart'
import { SuggestedInstanceProps } from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import { Separator } from '@/components/ui/separator'
import { Location, ShieldTick, TruckFast } from 'iconsax-react'
import Image from 'next/image'

interface IProps {
    seller: SuggestedInstanceProps
}

const SellerItem: FC<IProps> = ({ seller }) => {
    const t = useTranslations()

    return (
        <li className="flex flex-col gap-4 rounded-2xl bg-grayscale-50 p-4">
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                     <Image
                   loading="lazy"
                        className="size-10 rounded-full"
                        src="/images/product/seller-default.png"
                        alt="shop"
                        width={40}
                        height={40}
                    />
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-grayscale-950">
                            {seller?.store?.name}
                        </span>
                        <span className="flex text-xs font-normal text-success-600">
                            {t('seller-verified')}
                            <div className="mx-2 h-4 w-[1px] bg-grayscale-700" />
                            <span>
                                {t('new')}{' '}
                                <span className="text-grayscale-700">
                                    {t('seller-new-4sough')}
                                </span>
                            </span>
                        </span>
                    </div>
                </div>

                <div className="hidden items-center md:flex">
                    <ShowPrice
                        price={seller.formattedPrice}
                        className="text-xl font-bold text-grayscale-950"
                    />
                </div>

                <ButtonAddToCart
                    className="hidden h-10 w-fit md:flex"
                    productInstanceId={seller.id}
                    showOutOfStuckText={false}
                    minimal
                />
            </div>

            <div className="grid grid-cols-3 gap-4 text-xs text-grayscale-950">
                <div className="col-span-2 flex items-center gap-2 md:col-span-1">
                    <ShieldTick size="24" />
                    {t('seller-authenticity-guaranteed')}
                </div>
                <div className="col-span-2 flex items-center gap-2 md:col-span-1">
                    <TruckFast size="24" />
                    {t('seller-fast-delivery')}
                </div>
                <div className="col-span-2 flex flex-row items-end gap-2 md:col-span-1">
                    <Location size="24" />
                    {seller?.store?.address?.city?.name}
                </div>
            </div>

            <Separator className="block md:hidden" />

            <div className="flex items-center justify-between md:hidden">
                <ShowPrice
                    price={seller.formattedPrice}
                    className="text-xl font-bold text-grayscale-950"
                />

                <ButtonAddToCart
                    className="h-10 w-fit"
                    productInstanceId={seller.id}
                    showOutOfStuckText={false}
                    minimal
                />
            </div>
        </li>
    )
}

export default SellerItem
