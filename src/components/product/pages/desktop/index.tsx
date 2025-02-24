import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import AboutProduct from '@/components/product/aboutProduct'
import FeatureCompareProducts from '@/components/product/features/compareProducts'
import InformationProduct from '@/components/product/info'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/sliders/product'
import { ProductResult } from '../../type'
import { useTranslations } from 'next-intl'
import useProductData from '@/queries/product/useProductData'

type Props = {
    product?: ProductResult
}

export default function ProductPage({ product }: Props) {
    // console.log({product:product?.product})
    // const translateProduct = useTranslations('productPage')

    // const {  suggestedInstance, isLoading } = useProductData()
    // const { data: reviewsData } = useReviews(slug[1])

    // const productInstanceId = suggestedInstance?.id

    // const [relatedProduct, setRelatedProduct] = useState()

    // const { data } = useProductRelated({
    //     productId: product?.id,
    //     slug: product?.category?.slug ?? '',
    // })

    // useEffect(() => {
    //     if (data?.result?.length) {
    //         setRelatedProduct(data?.result)
    //     }
    // }, [data])

    // if (isLoading) return <ProductPageSkeleton />
    return (
        <>
            {/* information */}
            <ContainerPrimary className="mt-10 flex flex-col items-start gap-5 lg:flex-row">
                <ContainerProduct>
                    <SliderProduct product={product?.product} />
                    <AboutProduct
                        product={product?.product}
                        suggestedInstance={product?.suggestedInstance}
                    />
                    <Sellers instances={product?.instances} />

                    {/* {false && <FeatureCompareProducts />} */}
                </ContainerProduct>
                <InformationProduct
                    attributes={product?.attributes}
                    product={product?.product}
                    suggestedInstance={product?.suggestedInstance}
                />
            </ContainerPrimary>

            <div className="py-10" />
            {/* </ContainerPrimary> */}

            {/* <Modal
                modalName="customer-images"
                closeBack
                component={<ModalCustomerImages />}
                className="max-w-2xl"
            /> */}
        </>
    )
}
