'use client'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import ResponsiveModal from '@/components/modals/responsive-modal'
import ModalWriteReview from '@/components/modals/writeReview'
import ProgressbarProductRating from '@/components/progress/product-rating'
import { Button } from '@/components/ui/button'
import useLargeScreen from '@/hooks/useLargeScreen'
import useReviewRating from '@/hooks/useReviewRating'
import useResponsive from '@/lib/useResponsive'
import { usePathname, useRouter } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import ReviewCount from '../reviewCount'

type CustomerRatingsProps = {
    total: number
    titleId?: string
}

export default function CustomerRatings({
    total,
    titleId,
}: CustomerRatingsProps) {
    const t = useTranslations()
    const router = useRouter()
    const { slug } = useParams()
    const pathname = usePathname()
    const isReviewPage = pathname.includes('reviews/')
    const [open, setOpen] = useState(false)

    const productInstanceSlug = slug as string
    const { setModal } = useShowModal()
    const authData = useAppSelector(selectAuth)
    const user = authData?.user

    const data = useReviewRating(productInstanceSlug)

    const largeScreen = useLargeScreen()
    const { isDesktop } = useResponsive()

    const handleViewAll = () => {
        router.push({
            pathname: `/reviews/[slug]`,
            params: { slug: productInstanceSlug },
        })
    }

    const openWriteReview = () => {
        if (user) setOpen(true)
        else setModal('auth')
    }

    return (
        <section
            aria-labelledby={titleId}
            className="flex max-w-[600px] flex-col gap-4 md:gap-8"
        >
            <h3
                id={titleId}
                className="text-lg font-bold text-grayscale-950 lg:text-2xl lg:leading-tight"
            >
                {t('customer-review')}
            </h3>

            <div className="flex items-start">
                <div className="flex w-full flex-col items-start gap-4 lg:w-auto">
                    {data?.result?.avg === null ? (
                        <>
                            <p className="text-base font-normal text-grayscale-950">
                                {t('Your-experience-is-valuable')}
                            </p>
                            <Button type="button" onClick={openWriteReview}>
                                {t('writeAReview')}
                            </Button>
                        </>
                    ) : (
                        <>
                            <p className="text-[2rem] font-bold leading-tight lg:min-w-56 lg:text-4xl">
                                {data?.result?.avg} {t('outOf')} 5
                            </p>

                            <ReviewCount
                                rate={Number(data?.result?.avg ?? 0)}
                                number={data?.result?.total ?? 0}
                                sizeStar={20}
                                instanceSlug={productInstanceSlug ?? ''}
                            />

                            <div className="my-2 flex gap-4 text-sm font-semibold md:hidden">
                                <Button type="button" onClick={openWriteReview}>
                                    {t('writeAReview')}
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    className="text-grayscale-700"
                                    onClick={handleViewAll}
                                >
                                    {t('see-all-reviews')} ({total})
                                </Button>
                            </div>

                            {!largeScreen && (
                                <ProgressbarProductRating
                                    productInstanceSlug={productInstanceSlug}
                                />
                            )}
                        </>
                    )}

                    <div className="hidden gap-5 text-sm font-semibold md:flex">
                        <Button type="button" onClick={openWriteReview}>
                            {t('writeAReview')}
                        </Button>
                        {!isReviewPage && data?.result?.avg ? (
                            <Button
                                type="button"
                                variant="outline"
                                className="text-grayscale-700"
                                onClick={handleViewAll}
                            >
                                {t('see-all-reviews')} ({total})
                            </Button>
                        ) : null}
                    </div>
                </div>

                <ResponsiveModal
                    open={open}
                    onOpenChange={setOpen}
                    onClose={() => setOpen(false)}
                    modalName={isDesktop ? undefined : t('writeAReview')}
                    mobileBodyScroll
                    desktopWidth="max-w-[640px]"
                    desktopHeight="max-h-[90vh]"
                    className="w-full p-0"
                    contentClassName="flex h-full flex-col"
                >
                    {({ handleClose }) => (
                        <ModalWriteReview
                            slug={productInstanceSlug}
                            onClose={() => {
                                handleClose()
                                setOpen(false)
                            }}
                            showAffectPrice={false}
                            maxImages={3}
                            isDesktop={isDesktop}
                        />
                    )}
                </ResponsiveModal>

                {data?.result?.avg !== null && largeScreen && (
                    <ProgressbarProductRating
                        productInstanceSlug={productInstanceSlug}
                    />
                )}
            </div>
        </section>
    )
}
