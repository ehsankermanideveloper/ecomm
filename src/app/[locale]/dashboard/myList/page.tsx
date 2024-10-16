'use client'
import MyListCard from '@/components/dashboard/lists/card'
import useFavorites from '@/queries/wishlists/useFavorites'
import React from 'react'

export default function DashboardLists() {
    const { data } = useFavorites()
    return (
        <div className="flex h-full flex-col rounded-2xl bg-white px-6 py-7">
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3">
                {data?.result?.map(({ id, product, productInstance }) => (
                    <MyListCard
                        {...{ id, product, productInstance }}
                        key={id}
                    />
                ))}
            </div>
        </div>
    )
}
