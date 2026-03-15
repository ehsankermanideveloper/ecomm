'use client'

import { Galleries } from '@/components/product/type'
import GalleryDesktop from './GalleryDesktop'
import GalleryMobile from './GalleryMobile'
import { GetProductBySlugResult } from '@/queries/product/useProductData'

interface ProductGalleryProps {
    galleries: Galleries[]
    productName: string
    productSSR: GetProductBySlugResult
}

export default function ProductGallery({
    galleries,
    productName,
    productSSR,
}: ProductGalleryProps) {
    return (
        <>
            <GalleryMobile  galleries={galleries} productName={productName} />
            <GalleryDesktop
                productSSR={productSSR}
                galleries={galleries}
                productName={productName}
            />
        </>
    )
}
