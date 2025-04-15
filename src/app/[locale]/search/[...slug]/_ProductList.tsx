'use client'
import ContainerPrimary from '@/components/containers/primary'
import Header from '@/components/headers/header'
import ProductsList from '@/components/productList'

export default function ProductList() {

    return (
        <ContainerPrimary className="relative flex flex-col gap-8">
            <Header mobile />
            <ProductsList  description="" title="" />
        </ContainerPrimary>
    )
}
