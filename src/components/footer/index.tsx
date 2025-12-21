'use client'
import { useMemo, type FC } from 'react'

import useLargeScreen from '@/hooks/useLargeScreen'
import { usePathname } from '@/navigation'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'
import useMounted from '@/hooks/useMounted'

interface indexProps {}

const Footer: FC<indexProps> = ({}) => {
    const pathname = usePathname()
    const largeScreen = useLargeScreen()
    const mounted =useMounted()

    const isShow = useMemo(
        () => pathname === '/reviews' || pathname === '/landing/seller',
        [pathname]
    )
    if(!mounted)
    return null

    return (
        <footer>
            <div className="mt-auto hidden lg:block">
                {/* <FeedbackSection /> */}
                <FooterLinks />
                {/* <DownloadSection /> */}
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
