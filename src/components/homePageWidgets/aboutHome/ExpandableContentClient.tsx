'use client'

import ContainerPrimary from '@/components/containers/primary'
import { cn } from '@/lib/utils'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { ReactNode, useState } from 'react'

type Props = {
    html: string
    showMoreLabel: string
    showLessLabel: string | ReactNode
    className?: string
}

export default function ExpandableContentClient({
    html,
    showMoreLabel,
    showLessLabel,
    className,
}: Props) {
    const [expanded, setExpanded] = useState(false)

    if (!html) return null

    return (
        <div className={cn('bg-grayscale-200 py-4', className)}>
            <ContainerPrimary className="relative">
                <div
                    id="footer-content"
                    className={`overflow-hidden px-1 text-base font-medium text-grayscale-700 transition-all duration-200 ${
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
                        onClick={() => setExpanded((prev) => !prev)}
                        className="relative z-50 mt-2 flex items-center gap-1.5 font-medium text-primary-600 hover:underline"
                    >
                        {expanded ? (
                            <>
                                {showLessLabel} <ArrowUp2 size={16} />
                            </>
                        ) : (
                            <>
                                {showMoreLabel} <ArrowDown2 size={16} />
                            </>
                        )}
                    </button>
                </div>
            </ContainerPrimary>
        </div>
    )
}
