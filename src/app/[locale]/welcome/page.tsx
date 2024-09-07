import Header from '@/components/headers/header'
import LogoWithText from '@/components/logo/logoWithText'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function Welcome({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    const t = useTranslations('WellcomePage')

    return (
        <div className="fixed z-50 flex h-[100vh] w-full flex-col bg-[#E8F2FD]">
            <Header lg />
            <div className="m-auto flex h-full w-full flex-col gap-16 rounded-3xl bg-white px-8 py-10 lg:h-fit lg:max-w-[26.875rem]">
                <LogoWithText />
                <section className="flex flex-col justify-center gap-4">
                    <span className="text-3xl font-normal text-[#070707]">
                        <strong>{t('title')} E-</strong>Comme
                    </span>
                    <p className="text-lg font-normal text-[#4b737e]">
                        {t('description')}
                    </p>
                    <Link href={`/`}>
                        <Button className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                            Back to E-Comme
                        </Button>
                    </Link>
                    <Link href={'/dashboard/profile'}>
                        <span className="mx-auto cursor-pointer text-[#3570DB]">
                            Completion of specifications
                        </span>
                    </Link>
                </section>
            </div>
        </div>
    )
}
