'use client'

import { Galleries } from '@/components/product/type'
import GalleryDesktop from './GalleryDesktop'
import GalleryMobile from './GalleryMobile'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'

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
    const { selectedInstance } = useProductData()
    return (
        <>
            <GalleryMobile galleries={selectedInstance?.gallery ?? galleries} productName={productName} />
            <GalleryDesktop
                productSSR={productSSR}
                galleries={selectedInstance?.gallery ?? galleries}
                productName={productName}
            />
        </>
    )
}
