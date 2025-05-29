'use client'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import ProgressbarProductRating from '@/components/progress/product-rating'
import useLargeScreen from '@/hooks/useLargeScreen'
import useReviewRating from '@/hooks/useReviewRating'
import { useRouter } from '@/navigation'
import { useParams } from 'next/navigation'
import ReviewCount from '../reviewCount'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useAppSelector } from '@/redux/store'
import { selectAuth } from '@/redux/auth/authSlice'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { AuthModal } from '@/components/auth/AuthModal'

export default function CustomerRatings({
    productInstanceId,
}: {
    productInstanceId: string
}) {
    const t = useTranslations()
    const translateProduct = useTranslations()
    const router = useRouter()
    const { slug } = useParams()
    const [open, setOpen] = useState(false)

    const productInstanceSlug = slug as string
    const { setModal } = useShowModal()
    const authData = useAppSelector(selectAuth)
    const user = authData?.user

    const data = useReviewRating(productInstanceSlug)

    const largeScreen = useLargeScreen()

    const handleViewAll = () => {
        // @ts-expect-error
        router.push(`/reviews/${productInstanceSlug}`)
    }

    return (
        <>
            <h3 className="mb-3 text-lg font-bold text-black lg:mb-10 lg:text-[2rem] lg:leading-tight">
                {translateProduct('customer-review')}
            </h3>
            <div className="flex items-center justify-between">
                <div className="flex w-full flex-col gap-5 lg:w-auto">
                    {data?.result?.avg === null ? (
                        <p className="text-base font-normal text-base-black">
                            {t('Your-experience-is-valuable')}
                        </p>
                    ) : (
                        <>
                            <p className="text-[2rem] font-bold leading-tight lg:text-[4rem]">
                                {data?.result?.avg?.toFixed(1)} {t('outOf')} 5
                            </p>

                            <ReviewCount
                                rate={Number(data?.result?.avg)}
                                number={data?.result?.total ?? 0}
                                className="text-lg"
                                sizeStar="24"
                                instanceSlug={productInstanceSlug ?? ''}
                            />

                            {!largeScreen && (
                                <ProgressbarProductRating
                                    productInstanceSlug={productInstanceSlug}
                                />
                            )}
                        </>
                    )}

                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                        <button
                            type="button"
                            className="ms-auto flex h-10 w-32 items-center justify-center rounded-lg border border-primary-600 bg-primary-600 text-white lg:ms-0"
                            onClick={() => {
                                if (user) setOpen(true)
                                else {
                                    setModal(<AuthModal />)
                                }
                            }}
                        >
                            {t('writeAReview')}
                        </button>
                        {open && (
                            <Modal2
                                trigger={''}
                                open={open}
                                onClose={() => {
                                    setOpen(false)
                                }}
                                component={(props) => (
                                    <ModalWriteReview
                                        onClose={props.handleClose}
                                        productInstanceId={productInstanceId}
                                    />
                                )}
                                modalName=""
                                className="max-w-md p-0 lg:h-[90vh]"
                            />
                        )}
                        {false && (
                            <button
                                type="button"
                                className="flex h-10 w-32 items-center justify-center rounded-lg border border-border-primary text-font-gray"
                                onClick={handleViewAll}
                            >
                                View all reviews
                            </button>
                        )}
                    </div>
                </div>

                {data?.result?.avg !== null && largeScreen && (
                    <ProgressbarProductRating
                        productInstanceSlug={productInstanceSlug}
                    />
                )}
            </div>
        </>
    )
}
