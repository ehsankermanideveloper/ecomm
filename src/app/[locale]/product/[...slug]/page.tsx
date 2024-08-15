import ProductPage from '@/components/product-page'
import ProductPageMobile from '@/components/product-page-mobile'
import ProductContext from '@/components/product/context'

export default function Product({ params }) {
    return (
        <ProductContext>
            <div className="hidden lg:block">
                <ProductPage id={params.slug[0]} slug={params.slug[1]} />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile id={params.slug[0]} slug={params.slug[1]} />
            </div>
        </ProductContext>
    )
}
