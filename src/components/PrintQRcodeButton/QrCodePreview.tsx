'use client'
interface QrCodePreviewProps {
    qrCode?: string
}

export default function QrCodePreview({ qrCode }: QrCodePreviewProps) {
    return (
        <div className="mx-auto mb-6 flex justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-4">
            <img
                src={qrCode ?? ''}
                alt="Store QR Code"
                width={160}
                height={160}
                className="h-40 w-40"
            />
        </div>
    )
}
