'use client'

import { Galleries } from '@/components/product/type'
import GalleryDesktop from './GalleryDesktop'
import GalleryMobile from './GalleryMobile'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { clearOptions, setProduct } from '@/redux/product/productOptionsSlice'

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
    //don't change this section
    const dispatch = useDispatch()
    useEffect(() => {
        if (productSSR) dispatch(setProduct(productSSR))

        return () => {
            dispatch(clearOptions())
        }
    }, [productSSR])

    const { selectedInstance } = useProductData()
    return (
        <>
            <GalleryMobile
                galleries={selectedInstance?.gallery ?? galleries}
                productName={productName}
            />
            <GalleryDesktop
                productSSR={productSSR}
                galleries={selectedInstance?.gallery ?? galleries}
                productName={productName}
            />
        </>
    )
}
