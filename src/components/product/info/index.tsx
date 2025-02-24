import ButtonFavorite from '@/components/buttons/favorite'
import Modal2 from '@/components/modals/modal2'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { CreateTicket } from '@/components/ticketing'
import { Link } from '@/navigation'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { Share, ShieldTick } from 'iconsax-react'
import { HelpCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { Fragment, Suspense } from 'react'
import Breadcrumb from '../../breadcrumb'
import FeatureColors from '../features/colors'
import FeatureProtection from '../features/protection'
import FeatureSelect from '../features/select'

import { AttributesProps, Product, SuggestedInstanceProps } from '../type'
import FeatureInfoIsNotProduct from './isNotProduct'
import FeatureInfoIsProduct from './isProduct'

export default function InformationProduct({
    product,
    suggestedInstance,
    attributes,
}: {
    product?: Product
    suggestedInstance?: SuggestedInstanceProps
    attributes?: AttributesProps[]
}) {
    // const ReviewCount = dynamic(() => import('../reviewCount'))
    const t = useTranslations()
    const translateProduct = useTranslations('productPage')

    const productInstanceSlug = suggestedInstance?.slug
    const productInstanceId = suggestedInstance?.id
    const name = suggestedInstance?.store?.name
    const title = suggestedInstance?.title

    const breadcrumbData = [
        {
            title: product?.category?.name ?? 'Category Name',
            url: `/search/${product?.category?.slug}`,
        },
    ]

    return (
        <div className="sticky top-10 z-10 flex flex-1 flex-col gap-3">
            <div className="rounded-xl bg-bg-3 px-4 py-2">
                <Breadcrumb data={breadcrumbData} />
            </div>

            <div className="overflow-hidden rounded-xl bg-bg-3 py-3">
                <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                    <ButtonFavorite
                        style={1}
                        place="page"
                        className="end-4"
                        productId={product?.id}
                        productInstanceSlug={productInstanceSlug}
                        productInstanceId={productInstanceId}
                    />

                    <CreateTicket
                        refSubject={productInstanceSlug}
                        trigger={
                            <button
                                className="absolute end-4 top-32 z-10 flex aspect-square w-[2.5em] items-center justify-center rounded-full bg-white text-grayscale-950 shadow-sm-light lg:w-[3em]"
                                title="Report This item"
                                style={{
                                    boxShadow: '0px 4px 24px 0px #0000001A',
                                }}
                            >
                                <HelpCircle />
                            </button>
                        }
                        refId={productInstanceId}
                        refType={TicketTypeEnum.PRODUCT}
                    />

                    <Modal2
                        className="h-auto max-w-sm"
                        component={ModalShareLinkSocial}
                        modalName={t('share')}
                        trigger={
                            <button
                                className="absolute end-4 top-16 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:w-12"
                                title="Share This Product"
                            >
                                <Share className="aspect-square w-5 text-black lg:w-6" />
                            </button>
                        }
                    />
                    {/* <Suspense>
                        <ReviewCount />
                    </Suspense> */}

                    <div className="flex flex-col gap-2">
                        <p className="text-lg font-normal text-grayscale-950 underline underline-offset-4">
                            {name ?? ''}
                        </p>

                        <h1 className="w-[26.875rem] text-2xl font-bold">
                            {product?.name}
                        </h1>
                        <span className="text-grayscale-500">{title}</span>
                    </div>

                    {true ? (
                        <FeatureInfoIsProduct
                            suggestedInstance={suggestedInstance}
                        />
                    ) : (
                        <FeatureInfoIsNotProduct />
                    )}
                </div>

                {attributes?.map((item, index) => {
                    return (
                        <Fragment key={index}>
                            {item?.field.type === 'select' && (
                                <FeatureSelect {...item} />
                            )}

                            {item?.field.type === 'color' && (
                                <FeatureColors {...item} />
                            )}
                        </Fragment>
                    )
                })}

                {false && <FeatureProtection />}

                {/* <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                    <Profile2User size="1.5rem" />
                    <span>{translateProduct('shipping-message')}</span>
                </div> */}

                <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                    <ShieldTick size="1.5rem" />
                    <span>{translateProduct('90-day')}</span>
                    <Link
                        // @ts-expect-error
                        href={`/terms`}
                        className="ms-4 font-normal underline underline-offset-2"
                    >
                        {t('details')}
                    </Link>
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
