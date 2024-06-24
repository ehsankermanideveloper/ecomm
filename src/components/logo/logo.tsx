import type { FC } from 'react'
import Image from 'next/image'
import logo from '../../../public/logo.svg'

interface LogoTextProps {
    width?: number
    height?: number
}

const Logo: FC<LogoTextProps> = ({ height = 64, width = 64 }) => {
    return <Image src={logo} alt="" width={width} height={height} />
}
export default Logo
