'use client'
import { Suspense, type FC } from 'react'
import ContainerPrimary from '../containers/primary'
import dynamic from 'next/dynamic'

interface ProductListPageProps {}

const ProductListPage: FC<ProductListPageProps> = ({}) => {
    const ProductsList = dynamic(() => import('.'))

    return (
        <Suspense>
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <ProductsList description="" title="" />
            </ContainerPrimary>
        </Suspense>
    )
}
export default ProductListPage
