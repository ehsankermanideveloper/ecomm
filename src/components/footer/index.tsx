'use client'
import { useMemo, type FC } from 'react'

import useLargeScreen from '@/hooks/useLargeScreen'
import { usePathname } from '@/navigation'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'
import { SupportResult } from '@/queries/settings/useSupport'

interface indexProps {
    supportData?:SupportResult
}

const Footer: FC<indexProps> = ({supportData}) => {
    const pathname = usePathname()
    const largeScreen = useLargeScreen()

    const isShow = useMemo(
        () => pathname === '/reviews' || pathname === '/landing/seller',
        [pathname]
    )

    return (
        <>
            <div className="mt-auto max-lg:pb-20">
                {/* <FeedbackSection /> */}
                <FooterLinks supportData={supportData} />
                {/* <DownloadSection /> */}
            </div>
            {(!largeScreen && pathname.includes('/product')) ||
            isShow ? null : (
                <div className="relative flex w-full lg:hidden">
                    <MobileNavigation />
                </div>
            )}
        </>
    )
}
export default Footer
