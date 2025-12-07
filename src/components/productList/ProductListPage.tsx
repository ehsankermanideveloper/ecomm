import ProductsList from '.'
import ContainerPrimary from '../containers/primary'

interface ProductListPageProps {
    title?: string
}
export default function ProductListPage ({ title }:ProductListPageProps) {
  
    return (
        <ContainerPrimary className="relative flex flex-col lg:gap-8">
            <ProductsList description="" title={title} />
        </ContainerPrimary>
    )
}

