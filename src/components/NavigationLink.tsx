'use client'
import clsx from 'clsx'
import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { AnchorHTMLAttributes } from 'react'

interface NavigationLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string
}

export default function NavigationLink({ href, ...rest }: NavigationLinkProps) {
    const selectedLayoutSegment = useSelectedLayoutSegment()
    const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : '/'
    const isActive = pathname === href

    return (
        <Link
            aria-current={isActive ? 'page' : undefined}
            className={clsx(
                'inline-block px-2 py-3 transition-colors',
                isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
            )}
            href={href}
            {...rest}
        />
    )
}
