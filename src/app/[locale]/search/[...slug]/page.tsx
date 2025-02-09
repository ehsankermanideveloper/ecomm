import ContainerPrimary from '@/components/containers/primary'

import ProductsList from '@/components/productList'
import dynamic from 'next/dynamic'

export const revalidate = 3600

interface CategoryPageProps {
    params: any
    searchParams: { [key: string]: string | undefined }
}

export default async function ProductListPage({
    params,
    searchParams,
}: CategoryPageProps) {
    const slug = params.slug[0]
        const Header = dynamic(() => import('@/components/headers/header'))
    

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    
    return (
        <ContainerPrimary className="relative flex flex-col gap-8">
            <Header mobile />
            {/* <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} /> */}
            {/* <TopBanner />
            <TopCarousel className="hidden lg:inline" items={topCarouselData} /> */}
            <ProductsList slug={slug} description="" title="" />
        </ContainerPrimary>
    )
}
