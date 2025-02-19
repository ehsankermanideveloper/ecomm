import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import { Link } from '@/navigation'

interface LogoWithTextProps {}

const LogoWithText: FC<LogoWithTextProps> = () => {
    return (
        <Link href={'/'} className="flex min-w-fit  flex-row gap-2">
            <Image src={Logo} alt="" className=' w-24 h-20 lg:w-36 lg:h-20'  width={200} height={100} />
            {/* <div className="flex flex-col">
                <span className="text-[0.8rem]  lg:text-[2rem] font-light">
                    <span className="font-black">E</span>
                    -Comm
                </span>
                <span className="text-[8px] text-xs font-normal tracking-[0.315rem] text-[#070707]">
                    Online Store
                </span>
            </div> */}
        </Link>
    )
}
export default LogoWithText
