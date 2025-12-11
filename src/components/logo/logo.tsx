import { Link } from '@/navigation'
import Image from 'next/image'
import type { FC } from 'react'
import logo from '../../../public/logo.svg'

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
    if ((type = 'white'))
        return (
            <Link href="/">
                <Image
                    className={className}
                    src={logo}
                    alt="4sough"
                    width={width}
                    height={height}
                />
            </Link>
        )
    return (
        <Link href="/">
            <Image
                className={className}
                src={logo}
                alt="4sough"
                width={width}
                height={height}
            />
        </Link>
    )
}
export default Logo
