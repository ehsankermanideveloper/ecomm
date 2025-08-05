import Image from 'next/image'
import type { FC } from 'react'
import logo from '../../../public/logo.svg'
import LogoFA from '../../../public/logofa.svg'
import useLocale from '@/hooks/useLocale'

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
            src={locale?.localeCode === 'en' ? logo : LogoFA}
            alt=""
            width={width}
            height={height}
        />
    )
}
export default Logo
