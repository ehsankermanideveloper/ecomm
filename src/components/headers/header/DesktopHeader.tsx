import HeadUp from './HeadUp'

import { Skeleton } from '@/components/ui/skeleton'
import { Locale } from '@/i18n/routing'
import dynamic from 'next/dynamic'

export default function DesktopHeader({ locale }: { locale: Locale }) {
    const MegaMenu = dynamic(() => import('@/components/megaMenu/index'), {
        ssr: false,
        loading: () => (
            <section className="w-full overflow-hidden">
                {' '}
                <Skeleton className="h-10 w-full rounded-xl" />
            </section>
        ),
    })

    return (
        <>
            <div className="sticky top-0 z-50 hidden flex-col lg:flex">
                <HeadUp locale={locale} />
            </div>
            <section className="z-10 hidden flex-col lg:flex">
                <MegaMenu />
            </section>
        </>
    )
}
