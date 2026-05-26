'use client'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import { DrawerClose } from '@/components/ui/drawer'
import useResponsive from '@/lib/useResponsive'
import { Printer } from 'iconsax-react'
import HiddenPrintQRCode from './HiddenPrintQRCode'
import SkeletonPrintQRcodeModal from './SkeletonPrintQRcodeModal'
import StoreQrDetails from './StoreQrDetails'
import { printPdfInHiddenIframe } from './pdfRender'
import type { QrCodeData } from './types'
import { useQrPdfExport } from './useQrPdfExport'
import { useTranslations } from 'next-intl'

interface PrintQRcodeModalProps {
    data?: QrCodeData
    isPending: boolean
}

export default function PrintQRcodeModal({
    data,
    isPending,
}: PrintQRcodeModalProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    const { contentRef, isBusy, runPdfAction } = useQrPdfExport(data?.qrCode)
    const CancelWrapper = isDesktop ? DialogClose : DrawerClose

    const handlePrint = () =>
        runPdfAction(printPdfInHiddenIframe, t('print-qr-code-failed'))

    if (isPending) return <SkeletonPrintQRcodeModal />

    return (
        <>
            <HiddenPrintQRCode ref={contentRef} data={data} />

            <div className="relative flex flex-col items-start">
                <div className="mb-6 flex w-full flex-col">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-primary-50 bg-primary-100 text-primary-600">
                        <Printer size={24} />
                    </span>

                    <div className="space-y-2 text-start">
                        <p className="text-lg font-semibold text-grayscale-950">
                            {t('qr-code-store')}
                        </p>
                        <p className="text-sm text-slate-500">
                            {t('print-qr-code-description')}
                        </p>
                    </div>
                </div>

                <StoreQrDetails
                    qrCode={data?.qrCode}
                    storeName={data?.storeName}
                    storeUrl={data?.storeUrl}
                />

                <div className="mt-3 flex w-full justify-end gap-3">
                    <CancelWrapper asChild>
                        <Button variant="outline" type="button">
                            {t('cancel')}
                        </Button>
                    </CancelWrapper>

                    <Button
                        variant="default"
                        type="button"
                        onClick={handlePrint}
                        disabled={isBusy || !data?.qrCode || isPending}
                    >
                        {isBusy
                            ? t('preparing') + '...'
                            : t('invoiceModal.print')}
                    </Button>
                </div>
            </div>
        </>
    )
}
