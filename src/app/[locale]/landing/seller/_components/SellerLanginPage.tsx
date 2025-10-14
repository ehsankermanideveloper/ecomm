'use client'

import CompareSection from './CompareSection'
import FaqSection from './FaqSection'
import HeroHeader from './HeroHeader'
import QasedSection from './QasedSection'
import RegisterSection from './RegisterSection'
import SellerSection from './SellerSection'
import StickySection from './StickySection'

export default function SellerLanginPage() {
    return (
        <div className="relative min-h-screen space-y-9 overflow-x-hidden md:space-y-28">
            <HeroHeader />
            <CompareSection />
            <RegisterSection />
            <SellerSection />
            <QasedSection />
            <FaqSection />
            <StickySection />
        </div>
    )
}
