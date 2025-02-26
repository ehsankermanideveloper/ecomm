'use client'
import MyListCard from '@/components/dashboard/lists/card'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useTranslations } from 'next-intl'
import React from 'react'

export default function DashboardLists() {
    const t = useTranslations()
    const { data } = useFavorites()

    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <div className="flex h-full flex-col rounded-2xl bg-white px-6 py-7">
                <HeaderMobile
                    title={t('my-list')}
                    className="mb-8 lg:hidden"
                    backLink="/dashboard"
                />

                <ul className="mb-10 flex border-b border-grayscale-100 text-lg font-medium">
                    <li className="-mb-[1px] border-b-4 border-primary-500 pb-2">
                        <button
                            type="button"
                            className="flex items-center gap-2.5 capitalize text-primary-500"
                        >
                            {t('favorite-list')}
                            <div className="flex aspect-square w-5 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                                {data?.result?.length}
                            </div>
                        </button>
                    </li>
                </ul>

                {!data?.result?.length ? (
                    <div className="flex h-[60vh] flex-col items-center justify-center">
                        <img src="/images/dashboard/no-mylist.svg" alt="" />
                        <p className="mt-10 text-center text-2xl font-medium">
                            {t('wishlist-empty')}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                        {data?.result?.map(
                            ({ id, product, productInstance }) => (
                                <MyListCard
                                    {...{ id, product, productInstance }}
                                    key={id}
                                />
                            )
                        )}
                    </div>
                )}
            </div>
        </React.Suspense>
    )
}
