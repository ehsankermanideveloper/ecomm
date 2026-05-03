'use client'
import { LocaleCode } from '@/hooks/useLocale'
import {
    Gift,
    Key,
    LampCharge,
    ShieldTick,
    TruckFast,
    UsdCoin,
} from 'iconsax-react'
import { useTranslations } from 'next-intl'
import ContactForm from '../contactUs/ContactForm'
import LayoutMobile from '../mobileLayout'
import { aboutUsData, cartData } from './aboutUsData'

export default function AboutUs({ locale }: { locale: LocaleCode }) {
    const t = useTranslations()

    return (
        <LayoutMobile
            backUrl="/"
            title={t.rich('about-us', {
                count: 4,
                num: (chunks) => (
                    <span
                        style={{
                            fontFamily: 'DM Sans',
                        }}
                    >
                        {chunks}
                    </span>
                ),
            })}
        >
            <div className="mx-auto max-w-screen-lg">
                <div className="flex flex-col items-center justify-center gap-2 py-10">
                    <h1 className="text-2xl font-bold text-grayscale-950 lg:text-[32px]">
                        {t.rich('about-us', {
                            count: 4,
                            num: (chunks) => (
                                <span
                                    style={{
                                        fontFamily: 'DM Sans',
                                    }}
                                >
                                    {chunks}
                                </span>
                            ),
                        })}
                    </h1>
                    <p className="max-w-2xl text-center text-base font-medium text-grayscale-800 lg:text-lg">
                        {t('about-subtitle')}
                    </p>
                </div>
                <div className="space-y-4">
                    {aboutUsData[locale]?.map(({ title, description }) => (
                        <div key={title} className="space-y-2">
                            <h2 className="text-lg font-bold text-grayscale-950 lg:text-xl">
                                {title}
                            </h2>
                            <p className="text-justify text-base text-grayscale-700">
                                {description}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="grid gap-4 py-16 lg:grid-cols-3 lg:gap-6">
                    {cartData[locale]?.map(
                        ({ icon, title, description }, index) => (
                            <div
                                key={`cart-item-${index}`}
                                className="flex flex-col gap-2 rounded-2xl bg-primary-600 p-6 font-medium text-white lg:gap-4"
                                style={{
                                    backgroundImage:
                                        'url(/images/about-cart-bg.png)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                {icon === 'truck' && (
                                    <TruckFast
                                        size={32}
                                        style={{
                                            transform:
                                                locale === 'en'
                                                    ? 'rotateY(0)'
                                                    : 'rotateY(180deg)',
                                        }}
                                    />
                                )}
                                {icon === 'coin' && <UsdCoin size={32} />}
                                {icon === 'gift' && <Gift size={32} />}
                                {icon === 'lamp' && <LampCharge size={32} />}
                                {icon === 'shield' && <ShieldTick size={32} />}
                                {icon === 'key' && <Key size={32} />}
                                <div className="space-y-1">
                                    <h4 className="text-lg font-bold">
                                        {title}
                                    </h4>
                                    <p className="text-sm font-normal">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        )
                    )}
                </div>
                <ContactForm bg={true} />
            </div>
        </LayoutMobile>
    )
}
