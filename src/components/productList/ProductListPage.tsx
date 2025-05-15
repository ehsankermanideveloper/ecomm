'use client'
import type { FC } from 'react'
import Header from '../headers/header'
import ContainerPrimary from '../containers/primary'
import ProductsList from '.'

interface ProductListPageProps {}

const ProductListPage: FC<ProductListPageProps> = ({}) => {
    return (
        <ContainerPrimary className="relative flex flex-col lg:gap-8">
             <Header mobile mobileMenu />
            <ProductsList description="" title="" />
        </ContainerPrimary>
    )
}
export default ProductListPage
