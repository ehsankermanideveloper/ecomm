'use client'
import ReviewCommentCard from '@/components/dashboard/reviews/commentCard'
import ReviewWaitingCard from '@/components/dashboard/reviews/waitingCard'
import LayoutMobile from '@/components/mobileLayout'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import useLocale from '@/hooks/useLocale'
import useReviewWaiting from '@/queries/reviews/useReviewWaiting'
import useUserReviews from '@/queries/reviews/useUserReviews'
import { useTranslations } from 'next-intl'

const TabsEnum = {
    WAITING_COMMENT: 'waitingComment',
    COMMENTS: 'comments',
}

export default function ReviewPage() {
    const t = useTranslations()
    const { locale } = useLocale()
    const { data: userReviewsData, isLoading } = useUserReviews()
    const { products } = useReviewWaiting()

    const tabs = [
        {
            name: t('comments-waiting'),
            value: TabsEnum.WAITING_COMMENT,
        },
        {
            name: t('my-comments'),
            value: TabsEnum.COMMENTS,
        },
    ]

    return (
        <LayoutMobile
            title={t('write-reviews')}
            backUrl="/dashboard/overview"
            className="rounded-2xl bg-white p-6"
        >
            <Tabs
                defaultValue={TabsEnum.COMMENTS}
                className="flex flex-col gap-5"
                dir={locale?.direction}
            >
                <TabsList className="gap flex w-full justify-start rounded-none border-b bg-transparent">
                    {tabs.map((item) => (
                        <TabsTrigger
                            key={item.value}
                            value={item.value}
                            className="z-10 -mb-0.5 py-2 data-[state=active]:border-b-2 data-[state=active]:border-primary-600 data-[state=active]:text-primary-600 data-[state=active]:shadow-none"
                        >
                            {item.name}
                        </TabsTrigger>
                    ))}
                </TabsList>

                <TabsContent value={TabsEnum.WAITING_COMMENT}>
                    <div className="grid gap-5 lg:grid-cols-2">
                        {products?.data?.result?.map((product, index) => (
                            <ReviewWaitingCard
                                refetch={products.refetch}
                                product={product}
                                key={`waiting-item-${index}`}
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value={TabsEnum.COMMENTS}>
                    {isLoading ? (
                        <p>{t('loading')}</p>
                    ) : userReviewsData?.result?.length ? (
                        <div className="grid grid-cols-1 gap-10">
                            {userReviewsData.result.map((item) => (
                                <ReviewCommentCard {...item} key={item.id} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-gray-500">
                            {t('no-comments')}
                        </p>
                    )}
                </TabsContent>
            </Tabs>
        </LayoutMobile>
    )
}
