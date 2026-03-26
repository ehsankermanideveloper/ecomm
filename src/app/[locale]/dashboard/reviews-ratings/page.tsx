'use client'

import DashboardMobileHeader from '@/components/headers/DashboardMobileHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SearchNormal1 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import NewReviewTab from './_components/NewReviewTab'
import MyReviewsTab from './_components/MyReviewsTab'

const TAB_IDS = {
    NEW_REVIEW: 'new-review',
    MY_REVIEWS: 'my-reviews',
} as const

type ReviewsTabId = (typeof TAB_IDS)[keyof typeof TAB_IDS]

/** جهت بر اساس locale از URL تا از اولین رندر ثابت باشد (جلوگیری از تغییر ناگهانی) */
function useDirection() {
    const params = useParams()
    const locale = params?.locale as string | undefined
    return locale === 'en' ? 'ltr' : 'rtl'
}

function ReviewsTabsContent({
    direction,
    tabs,
    activeTab,
    onTabChange,
    variant = 'desktop',
}: {
    direction: 'rtl' | 'ltr'
    tabs: { name: string; value: string }[]
    activeTab: ReviewsTabId
    onTabChange: (value: string) => void
    variant?: 'mobile' | 'desktop'
}) {
    const isMobile = variant === 'mobile'
    return (
        <Tabs
            value={activeTab}
            onValueChange={onTabChange}
            className="flex flex-col gap-5"
            dir={direction}
        >
            <TabsList
                className={
                    isMobile
                        ? 'flex w-full gap-0 rounded-none border-b border-[#E7E7E7] bg-transparent'
                        : 'flex w-full justify-start gap-0 rounded-none border-b border-grayscale-200 bg-transparent'
                }
            >
                {tabs.map((item) => (
                    <TabsTrigger
                        key={item.value}
                        value={item.value}
                        className={
                            isMobile
                                ? 'z-10 -mb-[0.0625rem] flex flex-1 justify-center border-b-2 border-transparent pb-2 text-xs font-medium text-[#B0B0B0] data-[state=active]:border-primary-600 data-[state=active]:text-primary-600 data-[state=active]:shadow-none'
                                : 'z-10 -mb-0.5 py-2 data-[state=active]:border-b-2 data-[state=active]:border-primary-600 data-[state=active]:text-primary-600 data-[state=active]:shadow-none'
                        }
                    >
                        {item.name}
                    </TabsTrigger>
                ))}
            </TabsList>
            <TabsContent value={TAB_IDS.NEW_REVIEW} className="mt-4">
                <NewReviewTab />
            </TabsContent>
            <TabsContent value={TAB_IDS.MY_REVIEWS} className="mt-4">
                <MyReviewsTab />
            </TabsContent>
        </Tabs>
    )
}

export default function ReviewsRatingsPage() {
    const t = useTranslations()
    const direction = useDirection()
    const [activeTab, setActiveTab] = useState<ReviewsTabId>(
        TAB_IDS.NEW_REVIEW
    )
    const [searchValue, setSearchValue] = useState('')

    const handleTabChange = (value: string) => {
        if (value !== TAB_IDS.NEW_REVIEW && value !== TAB_IDS.MY_REVIEWS) {
            return
        }

        setActiveTab(value)
    }

    const tabs = [
        { name: t('reviews-ratings-tab-new'), value: TAB_IDS.NEW_REVIEW },
        { name: t('reviews-ratings-tab-my'), value: TAB_IDS.MY_REVIEWS },
    ]

    return (
        <>
            {/* نمای موبایل — همان الگوی لیست سفارشات: هدر داخل کارت با بازگشت + عنوان/جستجو + تب‌ها */}
            <div className="w-full lg:hidden">
                <div className="rounded-2xl bg-white p-4">
                    <DashboardMobileHeader
                        searchValue={searchValue}
                        onSearchChange={setSearchValue}
                        clearSearch={() => setSearchValue('')}
                        title={t('reviews-ratings-title')}
                        searchPlaceholder={t(
                            'reviews-ratings-search-placeholder'
                        )}
                        showSearchIcon={activeTab === TAB_IDS.NEW_REVIEW}
                    />
                    <div className="mt-4">
                        <ReviewsTabsContent
                            direction={direction}
                            tabs={tabs}
                            activeTab={activeTab}
                            onTabChange={handleTabChange}
                            variant="mobile"
                        />
                    </div>
                </div>
            </div>

            {/* نمای دسکتاپ — هدر کامل + تب‌ها (بدون LayoutMobile) */}
            <div className="hidden w-full lg:block">
                <div className="rounded-2xl bg-white p-6">
                    <header className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                            <h2 className="text-2xl font-bold text-grayscale-950">
                                {t('reviews-ratings-title')}
                            </h2>
                            <p className="text-base text-grayscale-700">
                                {t('reviews-ratings-new-subtitle')}
                            </p>
                        </div>
                        <div className="flex h-10 w-[240px] min-w-0 flex-shrink-0 items-center gap-2 rounded-lg bg-grayscale-50 px-3 py-2">
                            <SearchNormal1
                                className="flex-shrink-0 text-grayscale-500"
                                size={18}
                            />
                            <input
                                type="text"
                                className="h-full min-w-0 flex-1 bg-transparent text-sm placeholder:text-grayscale-500 focus:outline-none"
                                placeholder={t(
                                    'reviews-ratings-search-placeholder'
                                )}
                                value={searchValue}
                                onChange={(e) =>
                                    setSearchValue(e.target.value)
                                }
                            />
                        </div>
                    </header>
                    <ReviewsTabsContent
                        direction={direction}
                        tabs={tabs}
                        activeTab={activeTab}
                        onTabChange={handleTabChange}
                    />
                </div>
            </div>
        </>
    )
}
