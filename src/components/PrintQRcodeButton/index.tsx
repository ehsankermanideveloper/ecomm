'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { ScanBarcode } from 'iconsax-react'
import PrintQRcodeMobile from './PrintQRcodeMobile'
import PrintQRcodeModal from './PrintQRcodeModal'
import useStoreQrCode from './useStoreQrCode'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { QrCodeData } from './types'
import { useTranslations } from 'next-intl'
import { QrCode } from 'lucide-react'

interface PrintQRcodeButtonProps {
    qrCode: string
    storeName: string
    storeUrl: string
}

export default function PrintQRcodeButton(qrData: PrintQRcodeButtonProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    // const { data, isPending } = useStoreQrCode()

    const isPending = qrData?.qrCode ? false : true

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
