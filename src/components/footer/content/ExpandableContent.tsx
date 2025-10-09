'use client'

import ContainerPrimary from '@/components/containers/primary'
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
                        expanded ? 'max-h-auto' : 'max-h-28'
                    }`}
                    dangerouslySetInnerHTML={{ __html: html }}
                />

                {!expanded && (
                    <div
                        className="pointer-events-none absolute bottom-0 left-0 h-14 w-full"
                        style={{
                            background:
                                'linear-gradient(180deg, rgba(245, 247, 248, 0.2) 0%, rgba(222, 227, 231, 0.2) 100%)',
                            backdropFilter: 'blur(4px)',
                        }}
                    />
                )}

                <button
                    onClick={() => setExpanded(!expanded)}
                    className="relative z-10 mt-2 flex items-center gap-1.5 font-medium text-primary-600 hover:underline"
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
            </ContainerPrimary>
        </div>
    )
}
