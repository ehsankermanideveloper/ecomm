import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import { Link } from '@/navigation'
import { cn } from '@/lib/utils'

interface LogoWithTextProps {
    className?: string
    link?: boolean
}

const LogoWithText: FC<LogoWithTextProps> = ({ className, link = true }) => {
    if (link)
        return (
            <Link href={'/'} className="flex min-w-fit flex-row gap-2">
                <Image
                    src={Logo}
                    alt=""
                    className={cn('h-10 w-32 lg:h-12 lg:w-36', className)}
                    width={200}
                    height={100}
                />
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
