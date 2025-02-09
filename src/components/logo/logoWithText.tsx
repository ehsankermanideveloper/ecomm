import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import { Link } from '@/navigation'

interface LogoWithTextProps {}

const LogoWithText: FC<LogoWithTextProps> = () => {
    return (
        <Link href={'/'} className="flex min-w-fit  flex-row gap-2">
            <Image src={Logo} alt="" className='absolute -mt-7 w-20 h-20 lg:w-28 lg:h-28'  width={200} height={80} />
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
