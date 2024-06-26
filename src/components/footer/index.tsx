import type { FC } from 'react'
import CopyRight from './copyRight'

import DownloadSection from './downloadSection'
import FeedbackSection from './feedbackSection'
import FooterLinks from './FooterLinks'

interface indexProps {}

const Footer: FC<indexProps> = ({}) => {
    return (
        <div className="mt-auto">
            <FeedbackSection />
            <FooterLinks />
            <DownloadSection />
            <CopyRight />
        </div>
    )
}
export default Footer
