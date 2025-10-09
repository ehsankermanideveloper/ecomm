import Image from 'next/image'
import type { FC } from 'react'
import logoWhite from '../../../public/Logo-white.svg'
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
            <Image
                className={className}
                src={logoWhite}
                alt="4sough"
                width={width}
                height={height}
            />
        )
    return (
        <Image
            className={className}
            src={logo}
            alt="4sough"
            width={width}
            height={height}
        />
    )
}
export default Logo
