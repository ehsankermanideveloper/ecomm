'use client'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import ProgressbarProductRating from '@/components/progress/product-rating'
import useLargeScreen from '@/hooks/useLargeScreen'
import useReviewRating from '@/hooks/useReviewRating'
import { useRouter } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import ReviewCount from '../reviewCount'
import { Button } from '@/components/ui/button'
import { useMediaQuery } from 'usehooks-ts'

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
    const isLowerMd = useMediaQuery('(max-width: 768px)')

    const handleViewAll = () => {
        // @ts-expect-error
        router.push(`/reviews/${productInstanceSlug}`)
    }

    return (
        <section className="flex flex-col gap-4 md:gap-8">
            <h2 className="text-lg font-bold text-grayscale-950 lg:text-2xl lg:leading-tight">
                {translateProduct('customer-review')}
            </h2>

            <div className="flex items-start">
                <div className="flex w-full flex-col items-start gap-4 lg:w-auto">
                    {data?.result?.avg === null ? (
                        <>
                            <p className="text-base font-normal text-grayscale-950">
                                {t('Your-experience-is-valuable')}
                            </p>
                            <Button
                                type="button"
                                onClick={() => {
                                    if (user) setOpen(true)
                                    else {
                                        setModal('auth')
                                    }
                                }}
                            >
                                {t('writeAReview')}
                            </Button>
                        </>
                    ) : (
                        <>
                            <p className="text-[2rem] font-bold leading-tight lg:text-5xl">
                                {data?.result?.avg?.toFixed(1)} {t('outOf')} 5
                            </p>

                            <ReviewCount
                                rate={Number(data?.result?.avg)}
                                number={data?.result?.total ?? 0}
                                sizeStar="20"
                                instanceSlug={productInstanceSlug ?? ''}
                            />

                            <div className="my-2 flex gap-4 text-sm font-semibold md:hidden">
                                <Button
                                    type="button"
                                    onClick={() => {
                                        if (user) setOpen(true)
                                        else {
                                            setModal('auth')
                                        }
                                    }}
                                >
                                    {t('writeAReview')}
                                </Button>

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

                            {!largeScreen && (
                                <ProgressbarProductRating
                                    productInstanceSlug={productInstanceSlug}
                                />
                            )}
                        </>
                    )}

                    {!!data?.result?.avg && (
                        <div className="hidden gap-5 text-sm font-semibold md:flex">
                            <Button
                                type="button"
                                onClick={() => {
                                    if (user) setOpen(true)
                                    else {
                                        setModal('auth')
                                    }
                                }}
                            >
                                {t('writeAReview')}
                            </Button>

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
                    )}
                </div>

                {open && (
                    <Modal2
                        trigger={''}
                        direction={isLowerMd ? 'bottom' : ''}
                        open={open}
                        onClose={() => {
                            setOpen(false)
                        }}
                        component={(props) => (
                            <ModalWriteReview
                                slug={productInstanceSlug}
                                onClose={props.handleClose}
                            />
                        )}
                        className="max-w-[640px] p-0"
                    />
                )}

                {data?.result?.avg !== null && largeScreen && (
                    <ProgressbarProductRating
                        productInstanceSlug={productInstanceSlug}
                    />
                )}
            </div>
        </section>
    )
}
