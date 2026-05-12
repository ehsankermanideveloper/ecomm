'use client'
import { cn } from '@/lib/utils'
import { Link, usePathname, useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import React, { useState } from 'react'

type Pathname =
    | '/store/[storeSlug]'
    | '/store/[storeSlug]/laylam'
    | '/store/[storeSlug]/about'

export default function Tabs() {
    const path = usePathname()
    const params: { storeSlug: string } = useParams()
    const t = useTranslations()
    const router = useRouter()

    const [search, setSearch] = useState<string>('')

    const tabs: {
        title: string
        pathname: Pathname
    }[] = [
        { title: t('store'), pathname: '/store/[storeSlug]' },
        // { title: 'لیلام', pathname: '/store/[storeSlug]/laylam' },
        { title: ' درباره فروشگاه', pathname: '/store/[storeSlug]/about' },
    ]
    const handleSearch: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault()

        if (search) {
            router?.push({
                pathname: path as Pathname,
                params,
                query: { search },
            })
        }
    }
    return (
        <div className="flex items-center gap-6">
            <div className="flex-1 border-b">
                <ul className="flex items-stretch gap-6">
                    {tabs?.map(({ title, pathname }) => (
                        <li key={pathname}>
                            <Link
                                href={{ pathname, params }}
                                className={cn(
                                    'inline-flex border-b-2 border-transparent p-3 text-sm font-semibold lg:text-base',
                                    path === pathname
                                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                                        : 'text-grayscale-700'
                                )}
                            >
                                {title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
