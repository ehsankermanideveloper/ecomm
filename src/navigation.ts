import { createNavigation } from 'next-intl/navigation'
import { routing } from './i18n/routing'

import type { ComponentProps } from 'react'

type Href = ComponentProps<typeof Link>['href']
type HrefObject = Extract<Href, { pathname: string }>

export function parseHref(url?: string): HrefObject {
    const [pathname, queryString] = url?.split('?') || ['', '']

    return {
        pathname,
        query: Object.fromEntries(new URLSearchParams(queryString)),
    } as HrefObject
}

export const { Link, getPathname, redirect, usePathname, useRouter } =
    createNavigation(routing)
