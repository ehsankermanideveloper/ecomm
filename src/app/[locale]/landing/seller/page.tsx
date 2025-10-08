'use client'
import FaqSection from './components/FaqSection'
import HeroHeader from './components/HeroHeader'
import QasedSection from './components/QasedSection'
import RegisterSection from './components/RegisterSection'
import SellerSection from './components/SellerSection'
import StickySection from './components/StickySection'

export default function LandingPage() {
    return (
        <div
            className="relative min-h-screen space-y-9 overflow-x-hidden md:space-y-28"
            dir="rtl"
        >
            <HeroHeader />
            <SellerSection />
            <RegisterSection />
            <QasedSection />
            <FaqSection />
            <StickySection />
        </div>
    )
}
