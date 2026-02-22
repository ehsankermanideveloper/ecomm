'use client'
import { useMemo, type FC } from 'react'

import useResponsive from '@/lib/useResponsive'
import { usePathname } from '@/navigation'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'
import { SupportResult } from '@/queries/settings/useSupport'

interface indexProps {
    supportData?: SupportResult
}

const Footer: FC<indexProps> = ({ supportData }) => {
    const pathname = usePathname()
    const { isDesktop } = useResponsive()

    const isShow = useMemo(
        () => pathname === '/reviews' || pathname === '/landing/seller',
        [pathname]
    )

    return (
        <>
            <div className="mt-auto max-lg:pb-20">
                {/* <FeedbackSection /> */}
                {(isDesktop ||
                    !(
                        pathname.includes('/dashboard') ||
                        pathname.includes('/cart')
                    )) && <FooterLinks supportData={supportData} />}
                {/* <DownloadSection /> */}
            </div>
            {(!isDesktop &&
                (pathname.includes('/product') ||
                    pathname.includes('/dashboard/order'))) ||
            isShow ? null : (
                <div className="relative flex w-full lg:hidden">
                    <MobileNavigation />
                </div>
            )}
        </>
    )
}
export default Footer
