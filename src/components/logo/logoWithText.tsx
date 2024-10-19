import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import { Link } from '@/navigation'

interface LogoWithTextProps {}

const LogoWithText: FC<LogoWithTextProps> = () => {
    return (
        <Link href={'/'} className="flex min-w-fit w- flex-row gap-2">
            <Image src={Logo} alt="" className='w-10 h-10 lg:w-16 lg:h-16'  width={64} height={64} />
            <div className="flex flex-col">
                <span className="text-[0.8rem]  lg:text-[2rem] font-light">
                    <span className="font-black">E</span>
                    -Comm
                </span>
                <span className="text-[8px] text-xs font-normal tracking-[0.315rem] text-[#070707]">
                    Online Store
                </span>
            </div>
        </Link>
    )
}
export default LogoWithText
