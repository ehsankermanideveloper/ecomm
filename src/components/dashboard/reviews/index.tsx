'use client'
import ReviewCommentCard from '@/components/dashboard/reviews/commentCard'
import ReviewWaitingCard from '@/components/dashboard/reviews/waitingCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import useUserReviews from '@/queries/reviews/useUserReviews'

const TabsEnum = {
    WAITING_COMMENT: 'waitingComment',
    COMMENTS: 'comments',
}

const tabs = [
    {
        name: 'Waiting for a comment',
        value: TabsEnum.WAITING_COMMENT,
    },
    {
        name: 'My Comments',
        value: TabsEnum.COMMENTS,
    },
]

export default function ReviewPage() {
    const { data: userReviewsData, isLoading } = useUserReviews()

    return (
        <div className="rounded-2xl bg-white p-6">
            <p className="mb-4 text-2xl font-bold text-base-black">
                Write & Reviews
            </p>
            <Tabs
                defaultValue={TabsEnum.COMMENTS}
                className="flex flex-col gap-5"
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
                        {Array.from({ length: 2 }).map((_, index) => (
                            <ReviewWaitingCard key={`waiting-item-${index}`} />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value={TabsEnum.COMMENTS}>
                    {isLoading ? (
                        <p>Loading...</p>
                    ) : userReviewsData?.result?.length ? (
                        <div className="grid grid-cols-1 gap-10">
                            {userReviewsData.result.map((item) => (
                                <ReviewCommentCard {...item} key={item.id} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-gray-500">
                            No comments available.
                        </p>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}
