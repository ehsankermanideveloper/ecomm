import { useState } from "react"

// برای راحتی، هوک useLightbox هم تعریف می‌کنیم
export function useLightbox() {
    const [open, setOpen] = useState(false)
    const [images, setImages] = useState<string[]>([])
    const [initialIndex, setInitialIndex] = useState(0)

    const openLightbox = (imgs: string[], index: number = 0) => {
        setImages(imgs)
        setInitialIndex(index)
        setOpen(true)
    }

    const closeLightbox = () => setOpen(false)

    return {
        open,
        images,
        initialIndex,
        openLightbox,
        closeLightbox,
    }
}