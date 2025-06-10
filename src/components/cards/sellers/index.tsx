'use client'
import { SuggestedInstanceProps } from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import useResponsive from '@/lib/useResponsive'
import { ShieldTick, Shop } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import ButtonAddToCart from '../../buttons/addToCart'
import SendSeller from '../../icons/sendSeller'

export default function CardSeller(props: SuggestedInstanceProps) {
    const t = useTranslations()
    const { formattedPrice, store, id } = props

    const { isDesktop } = useResponsive()

    // useEffect(() => {
    //     if (formattedPrice) {
    //         console.log({ props })
    //     }
    // }, [formattedPrice])

    return (
        <div className="mt-4 flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm-light">
            <div className="flex items-center">
                <div className="flex w-80 gap-1">
                    <Shop size="1.5rem" color="#000" variant="Outline" />
                    <div>
                        <p className="text-sm font-semibold">{store.name}</p>
                        {/* <div className="flex items-center gap-2 text-xs">
                            <div className="flex gap-0.5">
                                <span className="text-font-dark">
                                    {t('satisfaction')}:
                                </span>
                                <span className="text-font-essential">
                                    100%
                                </span>
                            </div>
                            <div className="h-4 border-s border-border-dark" />
                            <div className="flex gap-0.5">
                                <span className="text-font-dark">
                                    {t('performance')}:
                                </span>
                                <span className="text-font-essential">
                                    {t('excellent')}
                                </span>
                            </div>
                        </div> */}
                    </div>
                </div>
                {isDesktop && (
                    <>
                        <div className="ms-auto w-48 text-lg font-bold">
                            <ShowPrice price={formattedPrice} />
                        </div>
                        <div className="w-56">
                            <ButtonAddToCart
                                className="h-10 w-48"
                                productInstanceId={id}
                            />
                        </div>
                    </>
                )}
            </div>

            <div className="flex items-center justify-between">
                <div className="flex max-w-96 items-end gap-1">
                    <div>
                        <ShieldTick
                            size="1.5rem"
                            color="#000"
                            variant="Outline"
                        />
                    </div>
                    <div className="text-xs text-grayscale-950">
                        {/* {t('seller-warranty')} */}
                        {t('authenticity-and-health-guarantee')}
                    </div>
                </div>
                {/* <div className="ms-auto flex w-48 items-center gap-2 text-xs text-font-dark2">
                    <TruckFast size="1.5rem" variant="Outline" />
                    <span>{t('seller-deliver')}</span>
                </div> */}
                {/* <ShowPrice price={formattedPrice} /> */}
                <div className="flex w-48 items-end justify-center gap-1 text-xs text-grayscale-950">
                    <SendSeller />
                    <span>{t('seller-send')}</span>
                </div>
            </div>

            {!isDesktop && (
                <div className="flex items-end justify-between border-t pt-5">
                    <div className="w-full text-lg font-bold">
                        <ShowPrice price={formattedPrice} />
                    </div>
                    <div className="w-48">
                        <ButtonAddToCart
                            className="h-10 w-48"
                            productInstanceId={id}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}
