import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import { Link } from '@/navigation'
import { cn } from '@/lib/utils'

interface LogoWithTextProps {
    className?: string
}

const LogoWithText: FC<LogoWithTextProps> = ({ className }) => {
    return (
        <Link href={'/'} className="flex min-w-fit flex-row gap-2">
            <Image
                src={Logo}
                alt=""
                className={cn('h-20 w-24 lg:h-20 lg:w-36', className)}
                width={200}
                height={100}
            />
        </Link>
    )
}
export default LogoWithText
