import { type FC } from 'react'
import CopyRight from './copyRight'

import DownloadSection from './downloadSection'
import FeedbackSection from './feedbackSection'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'

interface indexProps {}

const Footer: FC<indexProps> = ({}) => {
   
    return (
        <>
            <div className="mt-auto hidden lg:block">
                <FeedbackSection />
                <FooterLinks />
                <DownloadSection />
                <CopyRight />
            </div>
            <div className="flex w-full lg:hidden relative">
                <MobileNavigation />
            </div>
        </>
    )
}
export default Footer
