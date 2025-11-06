'use client'

import Image from '@/components/image'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import useQueryParams from '@/hooks/useQueryParams'
import useResponsive from '@/lib/useResponsive'
import { Link, redirect } from '@/navigation'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import { useLocale } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'

export default function CategoryMobile() {
    const { isDesktop } = useResponsive()
    const locale = useLocale()
    const { setParam, param } = useQueryParams()

    const { data } = useMegaCategories(locale as string)

    const categories = data?.result || []

    const [categoryId, setCategoryId] = useState<string>()

    const category = useMemo(
        () => categories?.find((cat) => cat?.id === categoryId),
        [categoryId, categories]
    )

    useEffect(() => {
        if (categoryId) {
            setParam([{ name: 'categoryId', value: categoryId }])
        }
    }, [categoryId])

    if (isDesktop)
        redirect({
            href: '/',
            locale,
        })

    return (
        <div className="relative top-14 flex h-[calc(100vh-136px)] w-full items-start overflow-hidden py-3">
            {/* Sidebar */}
            <div className="scroll-0 ms-3 h-full w-24 overflow-y-auto rounded-b-2xl rounded-t-2xl bg-grayscale-50">
                {categories?.map((cat, index) => (
                    <button
                        key={cat?.id}
                        onClick={() => setCategoryId(cat?.id)}
                        onLoad={(e) => {
                            if (cat?.id === (param('categoryId') as string))
                                e.currentTarget.click()
                            else if (index === 0) e.currentTarget.click()
                        }}
                        className={`flex w-full flex-col items-center justify-center px-2 py-3 text-sm ${
                            cat?.id === categoryId
                                ? 'rounded-2xl bg-primary-600 text-white'
                                : ''
                        }`}
                    >
                        <Image
                            src={cat?.icon?.link as string}
                            alt={cat?.name as string}
                            className="aspect-square w-10"
                            width={200}
                            height={200}
                        />
                        {cat?.name}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="h-full flex-1 overflow-y-auto px-4">
                <Accordion
                    type="single"
                    collapsible
                    defaultValue={param('subCategoryId') as string}
                >
                    {category?.children?.map((subCategory) => (
                        <AccordionItem
                            key={subCategory?.id}
                            value={subCategory?.id as string}
                            className="border-none"
                        >
                            <AccordionTrigger
                                className="text-sm text-grayscale-900 data-[state=open]:text-primary-600 data-[state=open]:no-underline"
                                onClick={() =>
                                    setParam([
                                        {
                                            name: 'subCategoryId',
                                            value: subCategory?.id as string,
                                        },
                                    ])
                                }
                            >
                                {subCategory?.name}
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="relative grid flex-1 grid-cols-3 items-start gap-6 py-3">
                                    {subCategory?.children?.map((item) => (
                                        <Link
                                            href={{
                                                pathname: `/search/[slug]`,
                                                params: { slug: item?.slug! },
                                            }}
                                            key={item?.id}
                                            className="flex flex-col items-center justify-start gap-2 rounded-xl text-center text-sm text-grayscale-800 hover:text-primary-500"
                                        >
                                            <div className="rounded-full bg-grayscale-50 p-3">
                                                <Image
                                                    src={
                                                        item?.image
                                                            ?.link as string
                                                    }
                                                    height={40}
                                                    width={40}
                                                    alt={item?.name as string}
                                                    className="aspect-square w-12"
                                                />
                                            </div>
                                            {item?.name}
                                        </Link>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    )
}
