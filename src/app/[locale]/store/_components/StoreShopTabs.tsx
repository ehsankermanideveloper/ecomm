import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ReactNode } from 'react'

export type StoreShopTab = 'store' | 'about'

interface StoreShopTabsProps {
    storeSlug: string
    storeLabel: string
    aboutLabel: string
    activeTab: StoreShopTab
    children: ReactNode
}

const tabTriggerClass =
    'flex items-center justify-center whitespace-nowrap p-3 transition-all'

export default async function StoreShopTabs({
    storeSlug,
    storeLabel,
    aboutLabel,
    activeTab,
    children,
}: StoreShopTabsProps) {
    return (
        <div className="space-y-4">
            <nav
                className="flex h-12 w-full items-center border-b border-grayscale-200 bg-transparent font-semibold text-grayscale-500"
                aria-label={storeLabel}
            >
                <Link
                    href={{
                        pathname: '/store/[storeSlug]',
                        params: { storeSlug },
                    }}
                    className={cn(
                        tabTriggerClass,
                        activeTab === 'store'
                            ? 'border-b-[2px] border-primary-600 bg-primary-50 text-primary-600'
                            : 'text-grayscale-500'
                    )}
                    aria-current={activeTab === 'store' ? 'page' : undefined}
                    scroll={false}
                >
                    {storeLabel}
                </Link>
                <Link
                    href={{
                        pathname: '/store/[storeSlug]',
                        params: { storeSlug },
                        query: { tab: 'about' },
                    }}
                    className={cn(
                        tabTriggerClass,
                        activeTab === 'about'
                            ? 'border-b-[2px] border-primary-600 bg-primary-50 text-primary-600'
                            : 'text-grayscale-500'
                    )}
                    aria-current={activeTab === 'about' ? 'page' : undefined}
                    scroll={false}
                >
                    {aboutLabel}
                </Link>
            </nav>
            {children}
        </div>
    )
}
