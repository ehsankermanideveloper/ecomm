import { headers } from 'next/headers'
import DesktopHeader from './DesktopHeader'
import MobileHeader from './MobileHeader'
import { Locale } from '@/i18n/routing'

export default function Header({ locale }: { locale: Locale }) {
    const pathname = headers().get('x-pathname') || '' // یا prop از layout

    if (pathname.includes('/landing/seller')) {
        return null
    }

    return (
        <>
            <DesktopHeader locale={locale} />
            <MobileHeader pathname={pathname} />
        </>
    )
}
