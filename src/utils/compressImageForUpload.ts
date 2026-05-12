/**
 * Downscales raster images before upload so mobile camera shots
 * (multi‑MP) do not stall uploads. SVG and non-image files are unchanged.
 */
export async function compressImageFileForUpload(
    file: File,
    opts: { maxWidth: number; maxHeight: number }
): Promise<File> {
    if (!file.type.startsWith('image/')) return file
    if (file.type === 'image/svg+xml') return file

    try {
        const bitmap = await createImageBitmap(file)
        const { width, height } = bitmap

        const scale = Math.min(
            opts.maxWidth / width,
            opts.maxHeight / height,
            1
        )

        if (
            scale >= 1 &&
            file.type === 'image/jpeg' &&
            file.size < 900 * 1024
        ) {
            bitmap.close()
            return file
        }

        const w = Math.max(1, Math.round(width * scale))
        const h = Math.max(1, Math.round(height * scale))

        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) {
            bitmap.close()
            return file
        }

        ctx.drawImage(bitmap, 0, 0, w, h)
        bitmap.close()

        const blob: Blob | null = await new Promise((resolve) =>
            canvas.toBlob(resolve, 'image/jpeg', 0.88)
        )
        if (!blob) return file

        const baseName = file.name.replace(/\.[^.]+$/, '')
        const newName = `${baseName || 'upload'}.jpg`
        return new File([blob], newName, {
            type: 'image/jpeg',
            lastModified: Date.now(),
        })
    } catch {
        return file
    }
}
