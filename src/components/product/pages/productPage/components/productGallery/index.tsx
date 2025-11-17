'use client'

import { Galleries } from '@/components/product/type'
import GalleryDesktop from './GalleryDesktop'
import GalleryMobile from './GalleryMobile'

interface ProductGalleryProps {
    galleries: Galleries[]
}

export default function ProductGallery({ galleries }: ProductGalleryProps) {
    return (
        <>
            <GalleryMobile galleries={galleries} />
            <GalleryDesktop galleries={galleries} />
        </>
    )
}
