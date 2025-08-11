import useLocale from '@/hooks/useLocale'
import Image from 'next/image'
import type { FC } from 'react'
import logo from '../../../public/logo.svg'

interface LogoTextProps {
    width?: number
    height?: number
    className?: string
}

const Logo: FC<LogoTextProps> = ({ height = 80, width = 200, className }) => {
    const { locale } = useLocale()
    return (
        <Image
            className={className}
            src={logo}
            alt=""
            width={width}
            height={height}
        />
    )
}
export default Logo
