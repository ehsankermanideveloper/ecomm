'use client'

import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

type Section = { id: string; label: string }

export default function ScrollSpyTOC({
    sections,
    className,
}: {
    sections: Section[]
    className?: string
}) {
    const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '')

    useEffect(() => {
        // Defer setup to idle to minimize hydration cost
        const start = (cb: () => void) =>
            (window as any).requestIdleCallback
                ? (window as any).requestIdleCallback(cb)
                : setTimeout(cb, 0)

        let observer: IntersectionObserver | null = null
        start(() => {
            observer = new IntersectionObserver(
                (entries) => {
                    const visible = entries
                        .filter((e) => e.isIntersecting)
                        .sort(
                            (a, b) => b.intersectionRatio - a.intersectionRatio
                        )[0]
                    if (visible?.target?.id) setActiveId(visible.target.id)
                },
                {
                    root: null,
                    rootMargin: '-50% 0px -50% 0px',
                    threshold: [0, 0.25, 0.5, 0.75, 1],
                }
            )

            sections.forEach(({ id }) => {
                const el = document.getElementById(id)
                if (el) observer!.observe(el)
            })
        })

        return () => observer?.disconnect()
    }, [sections])

    const handleClick = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault()
        document
            .getElementById(id)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.replaceState(null, '', `#${id}`)
        setActiveId(id) // immediate feedback
    }

    return (
        <ul
            className={cn(
                'flex list-decimal justify-between lg:justify-start  flex-row gap-2  p-6 lg:flex-col',
                className
            )}
        >
            {sections.map((sec) => (
                <li key={sec.id}>
                    <a
                        href={`#${sec.id}`}
                        onClick={handleClick(sec.id)}
                        className={`cursor-pointer underline ${
                            activeId === sec.id
                                ? 'text-blue-600'
                                : 'text-grayscale-950'
                        }`}
                    >
                        {sec.label}
                    </a>
                </li>
            ))}
        </ul>
    )
}
