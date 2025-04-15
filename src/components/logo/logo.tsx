import type { FC } from 'react'
import Image from 'next/image'
import logo from '../../../public/logo.svg'
import { Link } from '@/navigation'

interface LogoTextProps {
    width?: number
    height?: number
}

const Logo: FC<LogoTextProps> = ({ height = 80, width = 200 }) => {
    return (
        <Link href={'/'}>
            <Image
                className=""
                src={logo}
                alt=""
                width={width}
                height={height}
            />
        </Link>
    )
}
export default Logo
