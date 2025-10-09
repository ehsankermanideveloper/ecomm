'use client'
import { Link } from '@/navigation'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'

export default function RegisterSuccess() {
    const t = useTranslations()
    return (
        <div className="space-y-7 pt-4">
            <div className="relative flex items-center justify-center">
                <img
                    src="/landing/register.png"
                    alt=""
                    className="mx-auto"
                    width={131}
                    height={155}
                />
                <TickCircle
                    size={73}
                    className="absolute bottom-3 rounded-full text-success-500 backdrop-blur-sm"
                />
            </div>
            <div className="space-y-3">
                <p className="text-center font-medium text-grayscale-950">
                    {t('register-success')}
                </p>
                <p className="text-center text-sm text-grayscale-700">
                    {t('register-success-desc')}
                </p>
            </div>

            <Link
                href={{
                    pathname: '/',
                }}
                className="block w-full rounded-xl border border-grayscale-300 px-4 py-2 text-center text-grayscale-900"
            >
                {t('back-to-home')}
            </Link>
        </div>
    )
}
