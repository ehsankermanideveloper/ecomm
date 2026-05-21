const QR_CODE_API = 'https://api.qrserver.com/v1/create-qr-code/'

function blobToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () =>
            reject(reader.error ?? new Error('Failed to read QR image'))
        reader.readAsDataURL(blob)
    })
}

export async function fetchStoreQrCodeImage(storeUrl: string): Promise<string> {
    const params = new URLSearchParams({
        data: storeUrl,
        size: '300x300',
    })
    const response = await fetch(`${QR_CODE_API}?${params.toString()}`)

    if (!response.ok) {
        throw new Error(`QR code request failed: ${response.status}`)
    }

    const blob = await response.blob()
    if (!blob.type.startsWith('image/')) {
        throw new Error('Invalid QR code response')
    }

    return blobToDataUrl(blob)
}
