'use client'

import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerTrigger,
} from '@/components/ui/drawer'
import { HambergerMenu } from 'iconsax-react'
import { X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useRef } from 'react'

type Props = { className?: string }

export default function DrawerMenu({ className }: Props) {
    const t = useTranslations()
    const closeRef = useRef<HTMLButtonElement>(null)

    const handleScrollTo = useCallback(
        (id: string) => {
            closeRef.current?.click()

            setTimeout(() => {
                const el = document.querySelector(id)
                if (el) el.scrollIntoView({ behavior: 'smooth' })
            }, 500)
        },
        [closeRef.current]
    )

    return (
        <Drawer direction="right">
            <DrawerTrigger asChild>
                <button type="button" className={className}>
                    <HambergerMenu size={24} className="text-white" />
                </button>
            </DrawerTrigger>

            <DrawerContent
                className="start-10 h-full rounded-tr-none"
                dir="ltr"
            >
                <DrawerClose className="absolute start-4 top-4" ref={closeRef}>
                    <X className="h-4 w-4" />
                </DrawerClose>

                <ul
                    className="gap-3 space-y-2 px-6 py-10 text-base font-medium"
                    dir="rtl"
                >
                    <li>
                        <button onClick={() => handleScrollTo('#home')}>
                            {t('home')}
                        </button>
                    </li>
                    <li>
                        <button onClick={() => handleScrollTo('#faq')}>
                            {t('FAQ')}
                        </button>
                    </li>
                    <li>
                        <button onClick={() => handleScrollTo('#education')}>
                            {t('learn')}
                        </button>
                    </li>
                </ul>
            </DrawerContent>
        </Drawer>
    )
}
