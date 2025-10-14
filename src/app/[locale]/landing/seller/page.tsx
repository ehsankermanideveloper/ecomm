<<<<<<< HEAD
'use client'
import CompareSection from './_components/CompareSection'
=======
>>>>>>> 69c30875624019e957697e8a8c1f4a7921b14cbf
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
