'use client'
import { Link } from '@/navigation'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useEffect, useState } from 'react'
import MyListCard from '../card'

export default function ListsDashboard() {
    const [result, setResult] = useState<any>()
    const { data } = useFavorites()

    useEffect(() => {
        setResult(data?.result)
    }, [data])

    return (
        <div className="relative rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
                <p className="text-2xl font-semibold text-[#252525] underline underline-offset-8">
                    My Favorite List
                </p>

                <Link
                    // @ts-expect-error
                    href={'/dashboard/myList'}
                    className="font-semibold text-[#4A8CE7] underline underline-offset-2"
                >
                    Show all
                </Link>
            </div>

            <div className="relative mt-7 grid grid-cols-3 gap-x-5 gap-y-8">
                {result?.map(
                    (
                        {
                            product,
                            productInstance,
                            id,
                        }: { product: any; productInstance: any; id: string },
                        index: number
                    ) =>
                        index < 3 && (
                            <MyListCard
                                {...{ product, productInstance, id }}
                                key={id}
                            />
                        )
                )}
            </div>
        </div>
    )
}
