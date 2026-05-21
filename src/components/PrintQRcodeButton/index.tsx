'use client'
import Modal2 from '@/components/modals/modal2'
import useResponsive from '@/lib/useResponsive'
import { useQuery } from '@tanstack/react-query'
import { ScanBarcode } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { fetchStoreQrCodeImage } from './fetchStoreQrCodeImage'
import PrintQRcodeMobile from './PrintQRcodeMobile'
import PrintQRcodeModal from './PrintQRcodeModal'
import type { QrCodeData } from './types'

const baseUrl = process.env.NEXT_PUBLIC_CLIENT_URL

interface PrintQRcodeButtonProps {
    storeName: string
    slug: string
}

export default function PrintQRcodeButton({
    slug,
    storeName,
}: PrintQRcodeButtonProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations()

    const storeUrl = `${baseUrl}/store/${slug}`

    const { data: qrCode, isPending } = useQuery({
        queryKey: ['qr-code', slug, storeUrl],
        queryFn: () => fetchStoreQrCodeImage(storeUrl),
        enabled: Boolean(slug && baseUrl),
        staleTime: Infinity,
    })

    const qrData: QrCodeData | undefined = qrCode
        ? { qrCode, storeName, storeUrl }
        : undefined

    return (
        <Modal2
            trigger={
                <p className="flex cursor-pointer items-center gap-2 text-nowrap text-sm font-semibold text-grayscale-950">
                    <ScanBarcode size={18} />
                    {t('qr-code-store')}
                </p>
            }
            className="h-100vh max-md:p-0 md:h-auto md:w-[400px]"
            component={
                isDesktop ? (
                    <PrintQRcodeModal data={qrData} isPending={isPending} />
                ) : (
                    <PrintQRcodeMobile data={qrData} isPending={isPending} />
                )
            }
        />
    )
}
