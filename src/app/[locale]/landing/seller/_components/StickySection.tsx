'use client'

import { useRef } from 'react'
import RegisterButton from './RegisterButton'
import { useWindowScroll } from '@/hooks/useWindowScroll'
import { useTranslations } from 'next-intl'

export default function StickySection() {
    const sectionRef = useRef<HTMLDivElement | null>(null)
    const { scrollY, isAtTarget } = useWindowScroll(sectionRef)
    const showSticky = scrollY > 300 && !isAtTarget
    const t = useTranslations()

    const Title = () => {
        return (
            <p className="text-lg font-medium text-[#333740]">
                {t('seller-onboarding-register-panel')}
            </p>
        )
    }

    return (
        <>
            <div
                ref={sectionRef}
                className="relative flex w-full items-center justify-center gap-6 border-t bg-white p-6 text-center lg:border-none"
            >
                <Title />
                <RegisterButton />
            </div>

            {showSticky && (
                <div className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-between gap-6 bg-white/50 p-4 shadow-lg backdrop-blur-md transition-all duration-300 md:justify-center md:border-t md:bg-white">
                    <Title />
                    <RegisterButton />
                </div>
            )}
        </>
    )
}
