import LogoWithText from '@/components/logo/logoWithText'
import { Button } from '@/components/ui/button'
import WelcomeComponent from '@/components/welcome'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function Welcome({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    return <WelcomeComponent />
}
