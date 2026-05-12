import { Link } from '@/navigation'
import Image from 'next/image'
import type { FC } from 'react'

interface LogoWithTextProps {
    className?: string
    link?: boolean
}

const LogoWithText: FC<LogoWithTextProps> = ({ className, link = true }) => {
    if (link)
        return (
            <Link href={'/'} className="relative flex min-w-fit flex-row gap-2">
                 <Image
                   loading="lazy"
                    src={'/logo.svg'}
                    alt=""
                    className={`h-9 w-auto lg:h-12 ${className}`}
                    width={195}
                    height={48}
                />
                {process?.env?.NEXT_PUBLIC_ENV &&
                    process?.env?.NEXT_PUBLIC_ENV !== 'production' && (
                        <div className="text-md absolute right-0 top-0 z-10 -translate-y-1/2 rounded-full bg-success-100 px-2 font-semibold capitalize text-success-600">
                            {process.env.NEXT_PUBLIC_ENV}
                        </div>
                    )}
            </Link>
        )
    return (
         <Image
                   loading="lazy"
            src={'/logo.svg'}
            alt=""
            className={`h-9 w-auto lg:h-12 ${className}`}
            width={195}
            height={48}
        />
    )
}
export default LogoWithText
