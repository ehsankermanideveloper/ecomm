'use client'
import Breadcrumb from '@/components/breadcrumb'
import ButtonBack from '@/components/buttons/back'
import ButtonModal from '@/components/buttons/modal'
import CardProductReview from '@/components/cards/product-review'
import CompareReviews from '@/components/compares/reviews'
import ContainerPrimary from '@/components/containers/primary'
import ModalCustomerImages from '@/components/modals/customer-images'
import Modal from '@/components/modals/modal'
import ModalProductGallery from '@/components/modals/product-gallery'
import ReviewCount from '@/components/product/reviewCount'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useLargeScreen from '@/hooks/useLargeScreen'
import useReviewRating from '@/hooks/useReviewRating'
import getReviews from '@/queries/reviews/getReviews'
// import getReviewsRating from '@/queries/reviews/getReviewsRating'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import ProgressbarProductRating from '@/components/progress/product-rating'
import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import useProductData from '@/queries/product/useProductData'

const data = Array.from({ length: 9 })

const breadcrumbData = [
    { title: 'Sub page', url: '/category/saving-3/kkkk' },
    { title: 'Sub page', url: '/product/saving-3/kkkk' },
]

const dataTags = [
    { name: 'price', review: 20 },
    { name: 'material', review: 100 },
    { name: 'size', review: 3 },
    { name: 'appearnce', review: 53 },
    { name: 'comfort', review: 15 },
    { name: 'fit', review: 15 },
]

export default function ProductReviews() {
    const t = useTranslations()
    const translateProduct = useTranslations('productPage')
    const { slug } = useParams()

    const rating = useReviewRating((slug as string) ?? '')
    const largeScreen = useLargeScreen()

    const { data: dataAllReviews } = useQuery({
        queryKey: ['get-reviews'],
        queryFn: async () => await getReviews(slug as string),
    })
    const { product } = useProductData()

    const countCustomerImages = largeScreen ? 8 : 4
    const avg = rating?.result?.avg
    const total = rating?.result?.total
    return (
        <>
            <ContainerPrimary>
                {largeScreen && (
                    <div className="my-5">
                        <Breadcrumb data={breadcrumbData} />
                    </div>
                )}

                {!largeScreen && (
                    <div className="relative flex h-20 items-center justify-center text-center text-xl font-semibold">
                        <ButtonBack route="/" className="absolute start-4" />
                        <h3>Customer reviews</h3>
                    </div>
                )}

                {/* number reviews */}
                <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
                    {/* Product statistics */}
                    <div className="w-full">
                        {largeScreen && (
                            <h3 className="mb-5 text-2xl font-bold text-black">
                                {translateProduct('customer-review')}
                            </h3>
                        )}

                        <div className="flex w-full items-center justify-between">
                            <div className="flex w-full flex-col gap-5">
                                {largeScreen ? (
                                    <>
                                        <p className="text-2xl font-bold lg:text-[4rem] lg:leading-tight">
                                            {rating?.result?.avg?.toFixed(1)}{' '}
                                            out of 5
                                        </p>

                                        <ReviewCount
                                            rate={avg}
                                            number={total}
                                            className="text-lg"
                                            sizeStar="24"
                                            instanceSlug={slug as string}
                                        />
                                    </>
                                ) : (
                                    <div className="flex w-full items-center justify-between">
                                        <div>
                                            <p className="text-2xl font-bold lg:text-[4rem] lg:leading-tight">
                                                4.9 out of 5
                                            </p>

                                            <ReviewCount
                                                rate={Number(avg)}
                                                number={total}
                                                className="text-lg"
                                                sizeStar="24"
                                                instanceSlug={slug as string}
                                            />
                                        </div>
                                        <Modal2
                                            trigger={
                                                <button className="flex h-10 w-32 items-center justify-center rounded-lg border border-primary-600 bg-primary-600 text-white">
                                                    {t('writeAReview')}
                                                </button>
                                            }
                                            component={(props) => (
                                                <ModalWriteReview
                                                    onClose={() =>
                                                        props.handleClose()
                                                    }
                                                    productInstanceId={
                                                        product?.id
                                                    }
                                                />
                                            )}
                                            modalName=""
                                            className="max-w-2xl p-0 lg:h-[90vh]"
                                        />
                                    </div>
                                )}

                                <ProgressbarProductRating
                                    productInstanceSlug={String(slug)}
                                />

                                {largeScreen && (
                                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                                        <Modal2
                                            trigger={
                                                <button className="flex h-10 w-32 items-center justify-center rounded-lg border border-primary-600 bg-primary-600 text-white">
                                                    {t('writeAReview')}
                                                </button>
                                            }
                                            component={(props) => (
                                                <ModalWriteReview
                                                    onClose={props.handleClose}
                                                    productInstanceId={
                                                        product?.id
                                                    }
                                                />
                                            )}
                                            modalName=""
                                            className="max-w-2xl p-0 lg:h-[90vh]"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <CompareReviews />
                </div>

                <hr className="lg:border-1 my-5 border-0 lg:my-10" />
            </ContainerPrimary>

            <ContainerPrimary className="opacity-30">
                <div className="mb-4 flex items-center justify-between text-lg lg:text-2xl">
                    <p className="font-bold">Customer images</p>

                    <ButtonModal
                        activeModal="customer-images"
                        className="font-medium underline underline-offset-2"
                    >
                        View all
                    </ButtonModal>

                    <Modal
                        modalName="customer-images"
                        component={<ModalCustomerImages />}
                        className="max-w-2xl"
                    />
                </div>

                <div className="relative grid w-full grid-cols-4 gap-2.5 lg:grid-cols-8 lg:gap-4">
                    {data.map(
                        (item, index) =>
                            index < countCustomerImages && (
                                <div
                                    key={`product-customer-image-${index}`}
                                    className="relative aspect-square w-full overflow-hidden rounded-2xl border"
                                >
                                    <img
                                        src={'/images/product/phone-1.png'}
                                        alt=""
                                        className="h-full w-full"
                                    />
                                </div>
                            )
                    )}

                    {data.length > countCustomerImages && (
                        <Modal2
                            trigger={
                                <button className="absolute end-0 top-0 z-10 flex aspect-square h-full items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white">
                                    +{data.length - countCustomerImages}
                                </button>
                            }
                            component={<ModalProductGallery />}
                            modalName=""
                            className="lg:max-w-lg"
                        />
                    )}
                </div>
            </ContainerPrimary>

            <ContainerPrimary className="my-10 pb-10 lg:p-0">
                <p className="text-xl font-bold text-black opacity-30 lg:text-2xl">
                    FrequentMentions
                </p>

                <div className="mt-2 flex items-center gap-2 overflow-x-auto opacity-30 lg:mt-5">
                    {dataTags.map((item, index) => (
                        <button
                            type="button"
                            key={`product-review-tag-${index}`}
                            className="text-nowrap rounded-lg border border-[#CDCFD2] bg-white px-3 py-2 text-sm capitalize"
                        >
                            {item.name} ({item.review})
                        </button>
                    ))}
                </div>

                <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-center">
                    <p className="text-xl font-bold text-black">
                        {total ?? 0} {t('reviews')}
                    </p>

                    <div className="ms-auto flex gap-5 lg:gap-10">
                        <section className="flex items-center gap-2">
                            <label className="text-nowrap text-sm font-medium text-[#3E5D66]">
                                Filter by:
                            </label>
                            <Select defaultValue="all-stars">
                                <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                                    <SelectValue placeholder="All Stars" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value="all-stars">
                                            All Stars
                                        </SelectItem>
                                        <SelectItem value="TU">
                                            Türkiye
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </section>

                        <section className="flex items-center gap-2">
                            <label className="text-nowrap text-sm font-medium text-[#3E5D66]">
                                Sort by:
                            </label>
                            <Select defaultValue="most-relevant">
                                <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                                    <SelectValue placeholder="Most Relevant" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value="most-relevant">
                                            Most Relevant
                                        </SelectItem>
                                        <SelectItem value="TU">
                                            Türkiye
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </section>
                    </div>
                </div>
                <div className="mt-5 columns-1 gap-5 space-y-5 lg:columns-3">
                    {dataAllReviews?.result?.map((item: any, index: number) => (
                        <CardProductReview
                            key={`product-all-review-${index}`}
                            {...item}
                        />
                    ))}
                </div>
            </ContainerPrimary>
        </>
    )
}
