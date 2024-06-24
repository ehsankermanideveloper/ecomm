import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'
import SliderLanding from '@/components/slider.landing'

type Props = {
    params: { locale: string }
}

export default function IndexPage({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    const t = useTranslations('IndexPage')

    return (
        <>
            <SliderLanding />
        </>
    )
}
