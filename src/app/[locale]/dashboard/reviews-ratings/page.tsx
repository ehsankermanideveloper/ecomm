'use client'

import DashboardMobileHeader from '@/components/headers/DashboardMobileHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SearchNormal1 } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'
import MyReviewsTab from './_components/MyReviewsTab'
import NewReviewTab from './_components/NewReviewTab'
import useReviewsSearch from './useReviewsSearch'

const TAB_IDS = {
    NEW_REVIEW: 'new-review',
    MY_REVIEWS: 'my-reviews',
} as const

type ReviewsTabId = (typeof TAB_IDS)[keyof typeof TAB_IDS]
type Direction = 'rtl' | 'ltr'
type ReviewTabOption = { name: string; value: ReviewsTabId }

function ReviewsTabsContent({
    direction,
    tabs,
    activeTab,
    onTabChange,
    searchValue,
    variant = 'desktop',
}: {
    direction: Direction
    tabs: ReviewTabOption[]
    activeTab: ReviewsTabId
    onTabChange: (value: ReviewsTabId) => void
    searchValue: string
    variant?: 'mobile' | 'desktop'
}) {
    const isMobile = variant === 'mobile'

    const handleTabChange = (value: string) => {
        if (value === TAB_IDS.NEW_REVIEW || value === TAB_IDS.MY_REVIEWS) {
            onTabChange(value)
        }
    }

    return (
        <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="flex flex-col gap-5"
        >
            <TabsList
                dir={direction}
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
            <TabsContent
                value={TAB_IDS.NEW_REVIEW}
                className="mt-4"
                dir={direction}
            >
                <NewReviewTab searchValue={searchValue} />
            </TabsContent>
            <TabsContent
                value={TAB_IDS.MY_REVIEWS}
                className="mt-4"
                dir={direction}
            >
                <MyReviewsTab searchValue={searchValue} />
            </TabsContent>
        </Tabs>
    )
}

export default function ReviewsRatingsPage() {
    const t = useTranslations()
    const locale = useLocale()
    const direction: Direction = locale.toLowerCase().startsWith('en')
        ? 'ltr'
        : 'rtl'
    const [activeTab, setActiveTab] = useState<ReviewsTabId>(
        TAB_IDS.NEW_REVIEW
    )
    const { searchValue, debouncedSearchValue, setSearchValue, clearSearch } =
        useReviewsSearch()

    const tabs: ReviewTabOption[] = useMemo(() => [
        { name: t('reviews-ratings-tab-new'), value: TAB_IDS.NEW_REVIEW },
        { name: t('reviews-ratings-tab-my'), value: TAB_IDS.MY_REVIEWS },
    ], [t])
    const searchPlaceholder = useMemo(
        () => t('reviews-ratings-search-placeholder'),
        [t]
    )
    const pageTitle = useMemo(() => t('reviews-ratings-title'), [t])
    const pageSubtitle = useMemo(() => t('reviews-ratings-new-subtitle'), [t])

    return (
        <>
            <div className="w-full lg:hidden">
                <div className="rounded-2xl bg-white p-4">
                    <DashboardMobileHeader
                        searchValue={searchValue}
                        onSearchChange={setSearchValue}
                        clearSearch={clearSearch}
                        title={pageTitle}
                        searchPlaceholder={searchPlaceholder}
                        showSearchIcon
                    />
                    <div className="mt-4">
                        <ReviewsTabsContent
                            direction={direction}
                            tabs={tabs}
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                            searchValue={debouncedSearchValue}
                            variant="mobile"
                        />
                    </div>
                </div>
            </div>

            <div className="hidden w-full lg:block">
                <div className="rounded-2xl bg-white p-6">
                    <header className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                            <h2 className="text-2xl font-bold text-grayscale-950">
                                {pageTitle}
                            </h2>
                            <p className="text-base text-grayscale-700">
                                {pageSubtitle}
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
                                placeholder={searchPlaceholder}
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                            />
                        </div>
                    </header>
                    <ReviewsTabsContent
                        direction={direction}
                        tabs={tabs}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        searchValue={debouncedSearchValue}
                    />
                </div>
            </div>
        </>
    )
}
