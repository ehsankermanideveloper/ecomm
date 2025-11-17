import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { SuggestedInstanceProps } from '@/components/product/type'
import { Avatar } from '@/components/avatar'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import ButtonAddToCart from '@/components/buttons/addToCart'
import { ShieldTick, TruckFast } from 'iconsax-react'

interface IProps {
    seller: SuggestedInstanceProps
}

const SellerItem: FC<IProps> = ({ seller }) => {
    const t = useTranslations()

    return (
        <li className="flex flex-col gap-4 rounded-2xl bg-grayscale-50 p-4">
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    <Avatar
                        src="/images/product/seller-default.png"
                        alt="shop"
                    />
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-grayscale-950">
                            {seller.store.name}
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

                <div className="flex items-center">
                    <ShowPrice
                        price={seller.formattedPrice}
                        className="text-xl font-bold text-grayscale-950"
                    />
                </div>

                <ButtonAddToCart
                    className="h-10 w-fit"
                    productInstanceId={seller.id}
                    showOutOfStuckText={false}
                    minimal
                />
            </div>

            <div className="flex items-center text-xs text-grayscale-950">
                <div className="flex flex-1 items-center gap-2">
                    <ShieldTick />
                    {t('seller-authenticity-guaranteed')}
                </div>
                <div className="flex flex-1 items-center gap-2">
                    <TruckFast />
                    {t('seller-fast-delivery')}
                </div>
            </div>
        </li>
    )
}

export default SellerItem
