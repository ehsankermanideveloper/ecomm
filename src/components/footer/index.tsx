'use client'
import { useMemo, type FC } from 'react'

import useLargeScreen from '@/hooks/useLargeScreen'
import { usePathname } from '@/navigation'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'
import CopyRight from './copyRight'

interface indexProps {}

const Footer: FC<indexProps> = ({}) => {
    const pathname = usePathname()
    const largeScreen = useLargeScreen()

    const isShow = useMemo(
        () => pathname === '/reviews' || pathname === '/landing/seller',
        [pathname]
    )

    return (
        <footer>
            <div className="mt-auto hidden lg:block">
                {/* <FeedbackSection /> */}
                <FooterLinks />
                {/* <DownloadSection /> */}
            </div>
            <div className="hidden lg:block">
                <CopyRight />
            </div>
            {(!largeScreen && pathname.includes('/product')) ||
            isShow ? null : (
                <div className="relative flex w-full lg:hidden">
                    <MobileNavigation />
                </div>
            )}
        </footer>
    )
}
export default Footer
