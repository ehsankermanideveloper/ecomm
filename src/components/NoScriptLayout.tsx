import { ReactNode } from 'react'
import StaticMainLayout from './StaticMainLayout'

interface NoScriptLayoutProps {
    children: ReactNode
}

export default function NoScriptLayout({ children }: NoScriptLayoutProps) {
    return <StaticMainLayout>{children}</StaticMainLayout>
}
