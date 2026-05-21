'use client'
import { forwardRef } from 'react'
import PrintQRCode from './prints'
import type { QrCodeData } from './types'

interface HiddenPrintQRCodeProps {
    data?: Pick<QrCodeData, 'qrCode' | 'storeName' | 'storeUrl'>
}

const HiddenPrintQRCode = forwardRef<HTMLDivElement, HiddenPrintQRCodeProps>(
    function HiddenPrintQRCode({ data }, ref) {
        return (
            <PrintQRCode
                ref={ref}
                qrCode={data?.qrCode ?? ''}
                storeName={data?.storeName ?? ''}
                storeUrl={data?.storeUrl ?? ''}
            />
        )
    }
)

export default HiddenPrintQRCode
