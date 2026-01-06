'use client'

import { ReactNode } from 'react'
import AppProviders from '.'
import GlobalFocusHandler from '@/components/GlobalFocusHandler'

export default function Providers({ children }: { children: ReactNode }) {
    return (
        <AppProviders>
            <GlobalFocusHandler />
            {children}
        </AppProviders>
    )
}
