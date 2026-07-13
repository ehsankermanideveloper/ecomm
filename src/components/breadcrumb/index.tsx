'use client'

import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import type { ComponentProps, FC } from 'react'

type LocalizedHref = ComponentProps<typeof Link>['href']

export interface BreadcrumbItem {
    title: string
    href?: LocalizedHref
}

interface BreadcrumbProps {
    data?: BreadcrumbItem[]
    className?: string
}

const Breadcrumb: FC<BreadcrumbProps> = ({ data = [], className }) => {
    const t = useTranslations()

    const isLast = (index: number) => data.length === index + 1

    return (
        <nav aria-label="Breadcrumb" className={className}>
            <ol className="scroll-0 flex list-none flex-row items-center justify-start gap-2 overflow-x-auto whitespace-nowrap text-sm font-normal text-grayscale-600">
                <li>
                    <Link
                        href="/"
                        className="underline-offset-4 hover:underline"
                    >
                        {t('home-title')}
                    </Link>
                </li>

                {data.map((item, index) => {
                    const last = isLast(index)

                    return (
                        <li
                            className="flex items-center gap-2"
                            key={`${item.title}-${index}`}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                aria-hidden="true"
                                className="rtl:rotate-180"
                            >
                                <path
                                    d="M2.99994 8.00181L12.9981 7.99989M12.9981 7.99989L10.3063 5.30712M12.9981 7.99989L10.3063 10.6927"
                                    stroke="#4B737E"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>

                            {last || !item.href ? (
                                <span
                                    aria-current={last ? 'page' : undefined}
                                    className="text-grayscale-950"
                                >
                                    {item.title}
                                </span>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="underline-offset-4 hover:underline"
                                >
                                    {item.title}
                                </Link>
                            )}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}

export default Breadcrumb