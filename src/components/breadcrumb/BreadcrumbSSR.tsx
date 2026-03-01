import { cn } from '@/lib/utils'
import { FC } from 'react'
import { type Breadcrumb } from './type'
import { Link } from '@/navigation'
import { getTranslations } from 'next-intl/server'

export const BreadcrumbSSR: FC<Breadcrumb> = async ({ className, data }) => {
    const t = await getTranslations()
    if (!data?.length) return
    return (
        <nav aria-label="Breadcrumb" className={cn('hidden', className)}>
            <ol>
                <li>
                    <Link href="/">{t('home-title')}</Link>
                </li>
                {data?.map((item, index) => (
                    <li key={`b-${index}`}>
                        {/* @ts-ignore */}
                        <Link href={item.url}>{item.title}</Link>
                    </li>
                ))}
            </ol>
        </nav>
    )
}
