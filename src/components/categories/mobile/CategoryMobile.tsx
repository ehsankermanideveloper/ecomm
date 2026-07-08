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
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useMemo } from 'react'

export default function CategoryMobile({
    categories,
}: {
    categories: MenuTreeCategoriesItemType[]
}) {
    const { isDesktop } = useResponsive()
    const locale = useLocale()
    const t = useTranslations()
    const { setParam, param } = useQueryParams()

    const categoryId = param('categoryId')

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
        <div className="relative top-0 flex h-[calc(100vh-187px)] w-full items-start overflow-hidden py-3">
            {/* Sidebar */}
            <nav
                aria-label={t('categories')}
                className="ms-3 h-full w-24 overflow-hidden rounded-b-2xl rounded-t-2xl bg-grayscale-50"
            >
                <ul className="scrollbar-floating h-full overflow-y-auto">
                    {categories?.map((cat) => {
                        const imgSrc = cat?.icon?.link as string
                        const isActive = cat?.id === categoryId
                        return (
                            <li key={cat?.id}>
                                <button
                                    type="button"
                                    aria-current={isActive ? 'true' : undefined}
                                    onClick={() => {
                                        if (cat?.id)
                                            setParam([
                                                {
                                                    name: 'categoryId',
                                                    value: cat?.id,
                                                },
                                            ])
                                    }}
                                    className={`flex w-[95%] flex-col items-center justify-center px-2 py-3 text-sm  ${
                                        isActive
                                            ? 'rounded-2xl bg-primary-600 text-white '
                                            : ''
                                    }`}
                                >
                                    <Image
                                        loading="lazy"
                                        src={imgSrc}
                                        alt={cat?.name as string}
                                        className={`aspect-square w-10 ${isActive && 'invert'}`}
                                        width={200}
                                        height={200}
                                        unoptimized={imgSrc?.includes('.svg')}
                                    />
                                    {cat?.name}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </nav>

            {/* Content */}
            <div className="h-full flex-1 overflow-y-auto px-4">
                <Accordion
                    type="single"
                    collapsible
                    value={param('subCategoryId') as string}
                >
                    {category?.name && (
                        <AccordionItem
                            key={category?.name}
                            value={category?.id as string}
                            className="border-none"
                        >
                            <AccordionTrigger className="py-1 text-sm text-primary-600 underline data-[state=open]:text-primary-600 data-[state=open]:no-underline">
                                <Link
                                    href={{
                                        pathname: `/search/[slug]`,
                                        params: {
                                            slug: category?.slug!,
                                        },
                                    }}
                                >
                                    {t('all-products', {
                                        name: category?.name ?? '',
                                    })}
                                </Link>
                            </AccordionTrigger>
                        </AccordionItem>
                    )}
                    {category?.children?.map((subCategory) => (
                        <AccordionItem
                            key={subCategory?.id}
                            value={subCategory?.id as string}
                            className="border-none"
                        >
                            <AccordionTrigger
                                className="py-1 text-sm text-grayscale-900 data-[state=open]:text-primary-600 data-[state=open]:no-underline"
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
                                <ul className="relative grid flex-1 grid-cols-3 items-start gap-6 py-3">
                                    <li key={subCategory?.id}>
                                        <Link
                                            href={{
                                                pathname: `/search/[slug]`,
                                                params: {
                                                    slug: subCategory?.slug!,
                                                },
                                            }}
                                            className="flex flex-col items-center justify-start gap-2 rounded-xl text-center text-sm text-grayscale-800 hover:text-primary-500"
                                        >
                                            <div className="rounded-full bg-grayscale-50 p-3">
                                                <Image
                                                    loading="lazy"
                                                    src={
                                                        subCategory?.image
                                                            ?.link ?? ''
                                                    }
                                                    height={40}
                                                    width={40}
                                                    alt={
                                                        subCategory?.name as string
                                                    }
                                                    className="aspect-square w-12"
                                                    unoptimized={subCategory?.image?.link?.includes(
                                                        '.svg'
                                                    )}
                                                />
                                            </div>
                                            {t('all-products', {
                                                name: subCategory?.name ?? '',
                                            })}
                                        </Link>
                                    </li>
                                    {subCategory?.children?.map((item) => {
                                        const imgSrc = item?.image
                                            ?.link as string
                                        return (
                                            <li key={item?.id}>
                                                <Link
                                                    href={{
                                                        pathname: `/search/[slug]`,
                                                        params: {
                                                            slug: item?.slug!,
                                                        },
                                                    }}
                                                    className="flex flex-col items-center justify-start gap-2 rounded-xl text-center text-sm text-grayscale-800 hover:text-primary-500"
                                                >
                                                    <div className="rounded-full bg-grayscale-50 p-3">
                                                        <Image
                                                            loading="lazy"
                                                            src={imgSrc}
                                                            height={40}
                                                            width={40}
                                                            alt={
                                                                item?.name as string
                                                            }
                                                            className="aspect-square w-12"
                                                            unoptimized={imgSrc?.includes(
                                                                '.svg'
                                                            )}
                                                        />
                                                    </div>
                                                    {item?.name}
                                                </Link>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    )
}
