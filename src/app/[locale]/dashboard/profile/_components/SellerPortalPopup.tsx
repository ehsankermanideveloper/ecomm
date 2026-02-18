'use client'

import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

type SellerPortalPopupProps = {
    onClose: () => void
}

export default function SellerPortalPopup({ onClose }: SellerPortalPopupProps) {
    const t = useTranslations()


    return (
        <div className="">
            <div className="flex flex-col gap-4">

                {/* Second row: Title */}
                <div className="text-start">
                    <h3 className="text-[18px] font-semibold text-grayscale-900">
                        {t('seller-portal-popup-title')}
                    </h3>
                </div>

                {/* Third row: Description */}
                <div className="text-start">
                    <p className="text-[14px] font-normal text-grayscale-700">
                        {t('seller-portal-popup-description')}
                    </p>
                </div>

                {/* Fourth row: Primary block button */}
                <div className="pt-2">
                    <Link
                        href='https://seller.4sough.com/'
                        className="w-full rounded-lg bg-primary-700 flex items-center justify-center text-white h-10 hover:bg-primary-700/80 duration-200"
                        target='_blank'
                        onClick={onClose}
                    >
                       {t('go-seller-panel')}
                    </Link>
                </div>
            </div>
        </div>
    )
}
