import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import AboutProduct from '@/components/product/aboutProduct'
import InformationProduct from '@/components/product/info'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/sliders/product'
import { Suspense } from 'react'
import RelatedProduct from '../../relatedProduct'
import { ProductResult } from '../../type'
import ProductReviews from '../productReviews'
import CustomerRatings from '../../customerRatings'

type Props = {
    product?: ProductResult
}

export default function ProductPage({ product }: Props) {
    return (
        <>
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

            <RelatedProduct categorySlug={product?.product?.category?.slug} />

            <ContainerPrimary className="py-5">
                <CustomerRatings
                    productInstanceId={product?.suggestedInstance?.id ?? ''}
                />
            </ContainerPrimary>
            <Suspense>
                <ProductReviews
                    productId={product?.suggestedInstance?.slug ?? ''}
                    instanceId={product?.suggestedInstance?.id ?? ''}
                />
            </Suspense>

            {/* <div className="relative hidden flex-1 px-5 lg:block">
                    <div className="overflow-hidden rounded-xl bg-primary-50 py-3">
                        <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                            <ReviewCount rate={Number(avg)} number={total} />

                            <div className="flex flex-col gap-2">
                                <p className="text-lg font-normal text-black underline underline-offset-4">
                                    {name}
                                </p>

                                <h1 className="w-[26.875rem] text-2xl font-bold text-black">
                                    {title}
                                </h1>
                            </div>

                            {true ? (
                                <FeatureInfoIsProduct />
                            ) : (
                                <FeatureInfoIsNotProduct />
                            )}
                        </div>

                        <FeatureColors {...colors} />

                        <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                            <Profile2User size="1.5rem" />
                            <span>{translateProduct('shipping-message')}</span>
                        </div>

                        <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                            <ShieldTick size="1.5rem" />
                            <span>{translateProduct('90-day')}</span>
                            <Link
                                // @ts-expect-error
                                href={`#`}
                                className="ms-4 font-normal underline underline-offset-2"
                            >
                                {t('details')}
                            </Link>
                        </div>
                    </div>
                </div> */}
            {/* </ContainerPrimary> */}

            {/* <ContainerPrimary className=""> */}
            {/* <CarouselProducts title="Similar items you might like" /> */}
            {/* <CarouselProducts title="Recently viewed items" /> */}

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
