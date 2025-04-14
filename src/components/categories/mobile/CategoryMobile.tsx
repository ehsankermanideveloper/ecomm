'use client'

import Image from '@/components/image'
import useResponsive from '@/lib/useResponsive'
import { Link, redirect } from '@/navigation'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import { useLocale } from 'next-intl'
import { useMemo, useState } from 'react'

export default function CategoryMobile() {
    const { isDesktop } = useResponsive()
    const locale = useLocale()
    const { data } = useMegaCategories(locale as string)

    const categories = data?.result || []

    const [categoryId, setCategoryId] = useState<string>()

    const category = useMemo(
        () => categories?.find((cat) => cat?.id === categoryId),
        [categoryId, categories]
    )

    if (isDesktop)
        redirect({
            href: '/',
            locale,
        })

    return (
        <div className="relative flex flex-1 flex-col gap-4 pb-24 text-center">
            <div className="sticky top-0 z-10">
                {/* Sidebar */}
                <div
                    className="scroll-0 absolute start-0 top-full z-10 w-24 overflow-y-auto bg-[#f0f0f1]"
                    style={{ height: 'calc(100vh - 100px)' }}
                >
                    {categories?.map((cat, index) => (
                        <button
                            key={cat?.id}
                            onClick={() => setCategoryId(cat?.id)}
                            onLoad={(e) => {
                                if (index === 0) e.currentTarget.click()
                            }}
                            className={`flex w-full flex-col items-center justify-center border-b border-grayscale-300 px-2 py-3 text-sm last:border-b-0 ${
                                cat?.id === categoryId
                                    ? 'bg-white text-error-500'
                                    : 'border-e'
                            }`}
                        >
                            <Image
                                src={cat?.image?.link as string}
                                alt={cat?.name as string}
                                className="aspect-square w-10"
                                width={200}
                                height={200}
                            />
                            {cat?.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="relative ms-24 grid flex-1 grid-cols-3 items-start gap-6 px-4 py-3">
                {category?.children?.map((subCategory) => (
                    <Link
                        // @ts-expect-error
                        href={`/search/${subCategory?.slug}`}
                        key={subCategory?.id}
                        className="flex flex-col items-center justify-start gap-2 rounded-xl text-center text-sm text-grayscale-800 hover:text-primary-500"
                    >
                        <div className="rounded-full bg-grayscale-50 p-3">
                            <Image
                                src={subCategory?.image?.link as string}
                                height={40}
                                width={40}
                                alt={subCategory?.name as string}
                                className="aspect-square w-12"
                            />
                        </div>
                        {subCategory?.name}
                    </Link>
                ))}
            </div>
        </div>
    )
}
