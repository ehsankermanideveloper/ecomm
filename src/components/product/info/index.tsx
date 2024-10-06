'use client'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import useProductData from '@/queries/product/useProductData'
import useReviewRating from '@/hooks/useReviewRating'
import { Link } from '@/navigation'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { Profile2User, Share, ShieldTick } from 'iconsax-react'
import { HelpCircle } from 'lucide-react'
import { Fragment } from 'react'
import Banner from '../../banners/banner'
import Breadcrumb from '../../breadcrumb'
import ButtonFavorite from '../../buttons/favorite'
import ButtonModal from '../../buttons/modal'
import FeatureColors from '../features/colors'
import FeatureGroupSize from '../features/groupSize'
import FeatureProtection from '../features/protection'
import FeatureSize from '../features/size'
import ReviewCount from '../reviewCount'
import FeatureInfoIsNotProduct from './isNotProduct'
import FeatureInfoIsProduct from './isProduct'

const breadcrumbData = [
    { title: 'Sub page', url: '/category/saving-3/kkkk' },
    { title: 'Sub page', url: '/product/saving-3/kkkk' },
]

export default function InformationProduct() {
    const { product, seller, attributes, suggestedInstance } = useProductData()
    const dataReview = useReviewRating()

    const productInstanceSlug = seller?.slug ?? suggestedInstance?.slug
    const productInstanceId = seller?.id ?? suggestedInstance?.id
    const name = seller?.store?.name ?? suggestedInstance?.store?.name
    const title = seller?.title ?? suggestedInstance?.title

    return (
        <div className="relative flex flex-1 flex-col gap-3">
            <div className="rounded-xl bg-bg-3 px-4 py-2">
                <Breadcrumb data={breadcrumbData} />
            </div>

            <div className="overflow-hidden rounded-xl bg-bg-3 py-3">
                <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                    <ButtonFavorite
                        place="page"
                        className="end-4"
                        productId={product?.id}
                        productInstanceSlug={productInstanceSlug}
                        productInstanceId={productInstanceId}
                    />

                    <CreateTicket
                        refSubject={productInstanceSlug}
                        trigger={
                            <Button className="absolute end-4 top-32 z-10 flex aspect-square h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:h-12 lg:w-12">
                                <HelpCircle />
                            </Button>
                        }
                        refId={productInstanceId}
                        refType={TicketTypeEnum.PRODUCT}
                    />

                    <ButtonModal
                        activeModal="share-social"
                        className="absolute end-4 top-16 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:w-12"
                    >
                        <Share className="aspect-square w-5 text-black lg:w-6" />
                    </ButtonModal>

                    <ReviewCount
                        rate={dataReview?.result?.avg}
                        number={dataReview?.result?.total}
                    />

                    <div className="flex flex-col gap-2">
                        <Link
                            href={productInstanceSlug ?? ''}
                            className="text-lg font-normal text-black underline underline-offset-4"
                        >
                            {name ?? ''}
                        </Link>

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

                {attributes?.map((item, index) => {
                    return (
                        <Fragment key={index}>
                            {item?.field.fieldName === 'sizeGroup-options' && (
                                // @ts-ignore
                                <FeatureGroupSize {...item} />
                            )}

                            {item?.field.fieldName === 'size-options' && (
                                <FeatureSize {...item} />
                            )}

                            {item?.field.fieldName === 'color-options' && (
                                <FeatureColors {...item} />
                            )}
                        </Fragment>
                    )
                })}

                {false && <FeatureProtection />}

                <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                    <Profile2User size="1.5rem" />
                    <span>
                        Members with Plus status get free online Shipping.
                    </span>
                </div>

                <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                    <ShieldTick size="1.5rem" />
                    <span>Free 90-Day Returns</span>
                    <Link
                        href={`#`}
                        className="ms-4 font-normal underline underline-offset-2"
                    >
                        Details
                    </Link>
                </div>
            </div>

            <Banner
                image="/images/product/banner.png"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                title-content="Philosophy and Psychology Books"
                className="h-auto"
                classImage="h-auto"
                classContent="text-base-white w-[25ch]"
            />
        </div>
    )
}
