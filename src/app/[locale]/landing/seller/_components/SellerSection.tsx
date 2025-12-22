'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useTranslations } from 'next-intl'
import useMarketOverview from '../_api/useMarketOverview'

export default function SellerSection() {
    const { marketOverview } = useMarketOverview()
    const totalProducts = marketOverview?.data?.result?.totalProducts
    const totalCategories = marketOverview?.data?.result?.totalCategories

    const t = useTranslations()
    const cardItems = [
        {
            icon: '/icons/cart-3.svg',
            title: t('seller-onboarding-biggest-online-store'),
            description: t('seller-onboarding-product-stats', {
                products: totalProducts,
                categories: totalCategories,
            }),
        },
        {
            icon: '/icons/clock-circle.svg',
            title: t('seller-onboarding-easy-fast-registration'),
            description: t('seller-onboarding-store-registration-time'),
        },
        {
            icon: '/icons/bank-note.svg',
            title: t('seller-onboarding-fast-refund'),
            description: t('seller-onboarding-commission-desc'),
        },
        {
            icon: '/icons/hourglass.svg',
            title: t('seller-onboarding-24-7-selling'),
            description: t('seller-onboarding-no-holiday'),
        },
    ]
    return (
        <div id="seller-section">
            <ContainerPrimary className="relative !max-w-[79rem] space-y-16 text-grayscale-950">
                <h2 className="text-center text-base font-medium md:pt-10">
                    {t('seller-onboarding-why-sell')}
                </h2>

                <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
                    {cardItems?.map((item, index) => (
                        <div
                            className="flex flex-col items-center justify-center gap-2"
                            key={index}
                        >
                            <img src={item.icon} alt="" />
                            <h3 className="text-center text-base font-semibold">
                                {item.title}
                            </h3>
                            <p className="text-center font-medium text-grayscale-800">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </ContainerPrimary>
        </div>
    )
}
