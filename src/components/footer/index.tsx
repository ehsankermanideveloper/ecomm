'use client'
import { type FC } from 'react'
import CopyRight from './copyRight'

import DownloadSection from './downloadSection'
import FeedbackSection from './feedbackSection'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'
import useLargeScreen from '@/hooks/useLargeScreen'
import { usePathname } from '@/navigation'

interface indexProps {}

const Footer: FC<indexProps> = ({}) => {
    const pathname = usePathname()
    const largeScreen = useLargeScreen()

    return (
        <>
            <div className="mt-auto hidden lg:block">
                {/* <FeedbackSection /> */}
                <FooterLinks />
                <DownloadSection />
                <CopyRight />
            </div>
            {(!largeScreen && pathname.includes('/product')) ||
            pathname.includes('/reviews') ? null : (
                <div className="relative flex w-full lg:hidden">
                    <MobileNavigation />
                </div>
            )}
        </>
    )
}
export default Footer
