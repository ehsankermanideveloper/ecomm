import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import LogoFA from '../../../public/logofa.svg'
import { Link } from '@/navigation'
import { cn } from '@/lib/utils'
import useLocale from '@/hooks/useLocale'

interface LogoWithTextProps {
    className?: string
    link?: boolean
}

const LogoWithText: FC<LogoWithTextProps> = ({ className, link = true }) => {
    const { locale } = useLocale()
    if (link)
        return (
            <Link href={'/'} className="relative flex min-w-fit flex-row gap-2">
                <Image
                    src={locale?.localeCode === 'en' ? Logo : LogoFA}
                    alt=""
                    className={cn('h-10 w-32 lg:h-12 lg:w-36', className)}
                    width={200}
                    height={100}
                />
                {process?.env?.NEXT_PUBLIC_ENV && (
                    <div className="text-md absolute right-0 top-0 z-10 -translate-y-1/2 rounded-full bg-success-100 px-2 font-semibold capitalize text-success-600">
                        {process.env.NEXT_PUBLIC_ENV}
                    </div>
                )}
            </Link>
        )
    return (
        <Image
            src={Logo}
            alt=""
            className={cn('h-10 w-32 lg:h-12 lg:w-36', className)}
            width={200}
            height={100}
        />
    )
}
export default LogoWithText
