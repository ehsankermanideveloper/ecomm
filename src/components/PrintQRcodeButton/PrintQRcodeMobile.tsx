'use client'
import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import HiddenPrintQRCode from './HiddenPrintQRCode'
import SkeletonMobile from './SkeletonMobile'
import StoreQrDetails from './StoreQrDetails'
import { buildPdfFilename } from './pdfRender'
import type { QrCodeData } from './types'
import { useQrPdfExport } from './useQrPdfExport'

interface PrintQRcodeMobileProps {
    data?: QrCodeData
    isPending: boolean
}

export default function PrintQRcodeMobile({
    data,
    isPending,
}: PrintQRcodeMobileProps) {
    const { contentRef, isBusy, runPdfAction } = useQrPdfExport(data?.qrCode)
    const t = useTranslations()
    const handleDownloadPdf = () =>
        runPdfAction(
            (pdf) => pdf.save(buildPdfFilename(data?.storeName)),
            'Failed to export QR code PDF'
        )

    if (isPending) return <SkeletonMobile />

    return (
        <>
            <HiddenPrintQRCode ref={contentRef} data={data} />

            <div className="relative flex h-full w-full flex-col gap-4">
                <div className="flex h-[50px] w-full items-center border-b px-4 text-grayscale-950">
                    {/* <DrawerClose>
                        <ArrowLeft size={32} />
                    </DrawerClose> */}

                    <span className="absolute left-1/2 -translate-x-1/2 py-3 text-lg font-semibold text-grayscale-950">
                        {t('qr-code-store')}
                    </span>
                </div>

                <div className="flex flex-1 flex-col px-4">
                    <StoreQrDetails
                        qrCode={data?.qrCode}
                        storeName={data?.storeName}
                        storeUrl={data?.storeUrl}
                    />
                </div>

                <div className="sticky bottom-0 w-full bg-white p-4 shadow-[0_0_15px_-3px_#0000001a]">
                    <Button
                        type="button"
                        variant="default"
                        className="h-[38px] w-full"
                        disabled={isBusy || !data?.qrCode}
                        onClick={handleDownloadPdf}
                    >
                        {isBusy
                            ? t('downloading') + '...'
                            : t('download-qr-code')}
                    </Button>
                </div>
            </div>
        </>
    )
}
