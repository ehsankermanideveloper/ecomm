'use client'
import ButtonFavorite from '@/components/buttons/favorite'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { CreateTicket } from '@/components/ticketing'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { ShieldTick, Shop } from 'iconsax-react'
import { HelpCircle } from 'lucide-react'
import FeatureProtection from '../features/protection'

import ButtonAddToCart from '@/components/buttons/addToCart'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { useTranslations } from 'next-intl'
import { Fragment } from 'react'
import FeatureColors from '../features/colors'
import FeatureSelect from '../features/select'
import FeatureInfoIsNotProduct from './isNotProduct'
import FeatureInfoIsProduct from './isProduct'

interface InformationProductProps {
    productSSR?: GetProductBySlugResult
}

export default function InformationProduct({
    productSSR,
}: InformationProductProps) {
    const t = useTranslations()
    const translateProduct = useTranslations()

    const { attributes, suggestedInstance, product } = useProductData()

    const productInstanceSlug = suggestedInstance?.slug
    const productInstanceId = suggestedInstance?.id
    const storeName = new DOMParser().parseFromString(
        suggestedInstance?.store?.name ??
            productSSR?.suggestedProductInstances?.[0].store?.name,
        'text/html'
    ).documentElement.textContent
    const title = new DOMParser().parseFromString(
        suggestedInstance?.title ??
            productSSR?.suggestedProductInstances?.[0]?.title,
        'text/html'
    ).documentElement.textContent

    const brandName = new DOMParser().parseFromString(
        product?.brand?.name ?? productSSR?.product?.brand?.title ?? '',
        'text/html'
    ).documentElement.textContent

     const name = new DOMParser().parseFromString(
        product?.name ?? productSSR?.product?.name ?? '',
        'text/html'
    ).documentElement.textContent

    return (
        <div className="sticky top-10 z-10 flex flex-1 flex-col gap-3 p-4">
            <div className="overflow-hidden rounded-xl py-3">
                <div className="relative flex flex-col gap-5 border-b border-l-grayscale-300 py-4">
                    {/* <ReviewCount  /> */}

                    <div className="flex flex-row justify-start">
                        <div className="flex w-full flex-col gap-2">
                            <span className="min-min-h-8 text-base font-medium text-warning-600 underline">
                                {brandName}
                            </span>

                            <h1 className="min-h-8 w-[26.875rem] text-2xl font-bold">
                                {name}
                            </h1>
                            <span className="min-h-8 text-grayscale-500">
                                {title ?? ''}
                            </span>
                            <div className="flex min-h-8 w-fit flex-row items-center justify-start gap-3 rounded-xl bg-grayscale-100 px-2 py-1 text-grayscale-950">
                                {storeName && (
                                    <>
                                        <Shop size={20} /> {storeName}
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="relative flex flex-col justify-start gap-4 px-4">
                            <ButtonFavorite
                                style={1}
                                place="page"
                                className="static end-4"
                                productId={product?.id}
                                productInstanceSlug={productInstanceSlug}
                                productInstanceId={productInstanceId}
                            />

                            <CreateTicket
                                refSubject={productInstanceSlug}
                                trigger={
                                    <button
                                        className="static flex aspect-square w-[2.5em] items-center justify-center rounded-full bg-white text-grayscale-950 shadow-sm-light lg:w-[3em]"
                                        title="Report This item"
                                        style={{
                                            boxShadow:
                                                '0px 4px 24px 0px #0000001A',
                                        }}
                                    >
                                        <HelpCircle />
                                    </button>
                                }
                                refId={productInstanceId}
                                refType={TicketTypeEnum.PRODUCT}
                            />

                            <ModalShareLinkSocial />
                        </div>
                    </div>
                    {true ? (
                        <FeatureInfoIsProduct
                            suggestedInstance={suggestedInstance ?? undefined}
                        />
                    ) : (
                        <FeatureInfoIsNotProduct />
                    )}
                </div>
                {!product?.isSimpleProduct && (
                    <div className="border-b border-l-grayscale-300 py-4">
                        {attributes?.map((item, index) => {
                            return (
                                <Fragment key={index}>
                                    {item?.field.type === 'select' && (
                                        <FeatureSelect
                                            {...item}
                                            index={index}
                                        />
                                    )}

                                    {item?.field.type === 'color' && (
                                        <FeatureColors
                                            {...item}
                                            index={index}
                                        />
                                    )}
                                </Fragment>
                            )
                        })}
                    </div>
                )}
                <ButtonAddToCart
                    className="mt-4"
                    // productInstanceId={productInstanceId}
                />
                {false && <FeatureProtection />}

                {/* <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                    <Profile2User size="1.5rem" />
                    <span>{translateProduct('shipping-message')}</span>
                </div> */}

                <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                    <ShieldTick size="1.5rem" />
                    <span>
                        {translateProduct('authenticity-and-health-guarantee')}
                    </span>
                </div>
            </div>

            {/* <Banner
                image="/images/product/banner.png"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                title-content="Philosophy and Psychology Books"
                className="h-auto"
                classImage="h-auto"
                classContent="text-base-white w-[25ch]"
            /> */}
        </div>
    )
}
