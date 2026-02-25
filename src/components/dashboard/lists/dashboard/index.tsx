'use client'
import { Link } from '@/navigation'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useEffect, useState } from 'react'
import MyListCard from '../card'
import { useTranslations } from 'next-intl'

export default function ListsDashboard() {
    const t = useTranslations()
    const [result, setResult] = useState<any>()
    const { data } = useFavorites()

    useEffect(() => {
        setResult(data?.result)
    }, [data])

    return (
        <div className="relative rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
                <p className="text-2xl font-semibold text-[#252525] underline underline-offset-8">
                    {t('favorite-my-list')}
                </p>

                <Link
                    // @ts-expect-error
                    href={'/dashboard/myList'}
                    className="font-semibold text-primary-600 underline underline-offset-2"
                >
                    {t('show-all')}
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
