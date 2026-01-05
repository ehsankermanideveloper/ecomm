'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'

type SellerPortalPopupProps = {
    onClose: () => void
}

export default function SellerPortalPopup({ onClose }: SellerPortalPopupProps) {
    const t = useTranslations()
    const router = useRouter()

    const handleGoToSellerPanel = () => {
        router.push('/dashboard')
    }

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
                    <Button
                        onClick={handleGoToSellerPanel}
                        className="w-full"
                        size="lg"
                    >
                        Go to Seller Panel
                    </Button>
                </div>
            </div>
        </div>
    )
}
