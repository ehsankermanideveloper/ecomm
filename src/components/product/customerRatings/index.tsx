'use client'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import ProgressbarProductRating from '@/components/progress/product-rating'
import useLargeScreen from '@/hooks/useLargeScreen'
import useReviewRating from '@/hooks/useReviewRating'
import { usePathname, useRouter } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import ReviewCount from '../reviewCount'
import { Button } from '@/components/ui/button'
import { useMediaQuery } from 'usehooks-ts'

export default function CustomerRatings({ total }: { total: number }) {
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
    const isLowerMd = useMediaQuery('(max-width: 768px)')

    const handleViewAll = () => {
        router.push({
            pathname: `/reviews/[slug]`,
            params: { slug: productInstanceSlug },
        })
    }

    return (
        <section className="flex max-w-[600px] flex-col gap-4 md:gap-8">
            <h3 className="text-lg font-bold text-grayscale-950 lg:text-2xl lg:leading-tight">
                {t('customer-review')}
            </h3>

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
                            <p className="text-[2rem] font-bold leading-tight lg:text-5xl lg:min-w-52">
                                {data?.result?.avg} {t('outOf')} 5
                            </p>

                            <ReviewCount
                                rate={Number(data?.result?.avg ?? 0)}
                                number={data?.result?.total ?? 0}
                                sizeStar={20}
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
                        {!isReviewPage && data?.result?.avg ? (
                            <Button
                                type="button"
                                variant="outline"
                                className="text-grayscale-700"
                                onClick={handleViewAll}
                            >
                                {t('see-all-reviews')} ({total})
                            </Button>
                        ):null}
                    </div>
                </div>

                {open && (
                    <Modal2
                        trigger={''}
                        direction={isLowerMd ? 'bottom' : ''}
                        isDialog
                        open={open}
                        onClose={() => {
                            setOpen(false)
                        }}
                        component={(props) => (
                            <ModalWriteReview
                                slug={productInstanceSlug}
                                onClose={props.handleClose}
                                showAffectPrice={false}
                                maxImages={3}
                            />
                        )}
                        className="w-full p-0 md:max-w-[640px]"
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
