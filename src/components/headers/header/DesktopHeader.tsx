import HeadUp from './HeadUp'

import { Skeleton } from '@/components/ui/skeleton'
import { Locale } from '@/i18n/routing'
import dynamic from 'next/dynamic'

export default function DesktopHeader({ locale }: { locale: Locale }) {
    const MegaMenu = dynamic(() => import('@/components/megaMenu/index'), {
        ssr: false,
        loading: () => <Skeleton className="h-10 w-full rounded-xl" />,
    })

    return (
        <div className="hidden flex-col lg:flex">
            <HeadUp
                locale={locale}
                className="sticky top-0 z-50 w-full border-b bg-white py-4"
            />
            <MegaMenu />
        </div>
    )
}
