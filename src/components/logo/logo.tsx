import { Link } from '@/navigation'
import Image from 'next/image'
import type { FC } from 'react'

import logoWhite from '../../../public/Logo-white.svg'

interface LogoTextProps {
    width?: number
    height?: number
    className?: string
    type?: 'primary' | 'white'
}

const Logo: FC<LogoTextProps> = ({
    height = 80,
    width = 200,
    className,
    type = 'primary',
}) => {
    if (type === 'white')
        return (
            <Link href="/">
                 <Image
                   loading="lazy"
                    className={className}
                    src={logoWhite}
                    alt="4sough"
                    width={width}
                    height={height}
                />
            </Link>
        )

    if (type === 'primary')
        return (
            <Link href="/">
                 <Image
                   loading="lazy"
                    className={className}
                    src={'/logo.svg'}
                    alt="4sough"
                    width={width}
                    height={height}
                />
            </Link>
        )
}
export default Logo
