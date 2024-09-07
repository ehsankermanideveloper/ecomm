import { useTranslations } from 'next-intl'
import { ReactNode } from 'react'
import { Link } from '@/navigation'

type Props = {
    children?: ReactNode
    title: ReactNode
}

export default function PageLayout({ children, title }: Props) {
    const t = useTranslations('PageLayout')

    return (
        <div className="relative flex grow flex-col bg-slate-850 py-36">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute left-0 top-1 h-[1281.25rem] w-[1281.25rem] translate-x-[-47.5%] rounded-full bg-gradient-to-b from-slate-900 via-cyan-500" />
            </div>
            <div className="container relative flex grow flex-col px-4">
                <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                    {title}
                </h1>
                <div className="mt-6 text-gray-400 md:text-lg">{children}</div>
                <div className="mt-auto grid grid-cols-1 gap-4 pt-20 md:grid-cols-2 lg:gap-12">
                    <Link
                        href={'/'}
                        className="text-white underline underline-offset-4"
                    >
                        Back to home page
                    </Link>
                </div>
            </div>
        </div>
    )
}
