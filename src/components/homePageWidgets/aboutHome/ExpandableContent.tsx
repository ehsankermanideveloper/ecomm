'use client'

import ContainerPrimary from '@/components/containers/primary'
import { cn } from '@/lib/utils'
import { usePathname } from '@/navigation'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'
import { useTimeout } from 'usehooks-ts'

export default function ExpandableContent({ html }: { html: string }) {
    const pathname = usePathname()
    const t = useTranslations()
    const [expanded, setExpanded] = useState(false)

    const [delayShow, setDelayShow] = useState(false)
    useTimeout(() => setDelayShow(true), 1000)

    const isShow = useMemo(
        () => pathname === '/' || pathname === '/landing/seller',
        [pathname]
    )

    if (!isShow && !delayShow) return null

    return (
        <div className="bg-grayscale-200 py-4">
            <ContainerPrimary className="relative">
                <div
                    id="footer-content"
                    className={`overflow-hidden text-base font-medium text-grayscale-700 transition-all duration-200 ${
                        expanded ? '' : 'line-clamp-3'
                    }`}
                    dangerouslySetInnerHTML={{ __html: html }}
                />
                <div
                    className={cn(
                        '-mt-6 flex h-[53px] w-full items-center',
                        expanded
                            ? ''
                            : 'linear-gradient(180deg,rgba(245,247,248,0.2)_0%,rgba(222,227,231,0.2)_100%) z-30 backdrop-blur-[2px]'
                    )}
                >
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="relative z-50 mt-2 flex items-center gap-1.5 font-medium text-primary-600 hover:underline"
                    >
                        {expanded ? (
                            <>
                                {t('showLess')} <ArrowUp2 size={16} />
                            </>
                        ) : (
                            <>
                                {t('showMore')} <ArrowDown2 size={16} />
                            </>
                        )}
                    </button>
                </div>
            </ContainerPrimary>
        </div>
    )
}
