'use client'

import type { SearchAutocompleteResultType } from '@/queries/search/type'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import type { FC } from 'react'

export type CategorySuggestionsProps = {
    categories: SearchAutocompleteResultType['categories']
    setOpenSuggestions?: (value: boolean) => void
}

const CategorySuggestions: FC<CategorySuggestionsProps> = ({
    categories,
    setOpenSuggestions,
}) => {
    const t = useTranslations()
    const locale = useLocale()

    if (!categories?.length) return null

    return (
        <section className="flex flex-col gap-3 px-2">
            <span className="text-sm font-bold uppercase tracking-wider text-gray-400">
                {t('categories')}
            </span>
            <ul className="custom-scrollbar flex max-h-52 flex-col gap-1 overflow-y-auto">
                {categories.map((item) => (
                    <Link
                        key={`cat-${item?.keyword}`}
                        href={`/${locale}/search/${item.category.url}`}
                    >
                        <li
                            onClick={() => {
                                setOpenSuggestions?.(false)
                            }}
                            className="group flex cursor-pointer flex-col rounded-lg p-2 transition-colors hover:bg-primary-50"
                        >
                            <span className="text-sm font-medium text-gray-900 group-hover:text-primary-700">
                                {item.keyword}
                            </span>
                            <div className="flex items-center gap-1 text-[11px] text-gray-500">
                                <span>{t('in-category')}</span>
                                <span className="font-bold text-primary-500">
                                    {item.category.name}
                                </span>
                            </div>
                        </li>
                    </Link>
                ))}
            </ul>
        </section>
    )
}

export default CategorySuggestions
