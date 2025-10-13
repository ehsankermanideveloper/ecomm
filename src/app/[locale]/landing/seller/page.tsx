'use client'
import CompareSection from './_components/CompareSection'
import FaqSection from './_components/FaqSection'
import HeroHeader from './_components/HeroHeader'
import QasedSection from './_components/QasedSection'
import RegisterSection from './_components/RegisterSection'
import StickySection from './_components/StickySection'

export default function LandingPage() {
    return (
        <div className="relative min-h-screen space-y-9 overflow-x-hidden md:space-y-28">
            <HeroHeader />
            <CompareSection />
            {/* <SellerSection /> */}
            <RegisterSection />
            <QasedSection />
            <FaqSection />
            <StickySection />
        </div>
    )
}
