'use client'
import { GlobalSearch, Shop } from 'iconsax-react'
import InfoRow from './InfoRow'
import QrCodePreview from './QrCodePreview'
import { useTranslations } from 'next-intl'

interface StoreQrDetailsProps {
    qrCode?: string
    storeName?: string
    storeUrl?: string
}

export default function StoreQrDetails({
    qrCode,
    storeName,
    storeUrl,
}: StoreQrDetailsProps) {
    const t = useTranslations()
    return (
        <>
            <QrCodePreview qrCode={qrCode} />

            <InfoRow
                icon={<Shop size={24} />}
                label={t('store-name')}
                value={storeName}
            />

            <InfoRow
                icon={<GlobalSearch size={24} />}
                label={t('store-page-address')}
                value={storeUrl}
            />
        </>
    )
}
