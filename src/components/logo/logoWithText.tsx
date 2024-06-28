import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'

interface LogoWithTextProps {}

const LogoWithText: FC<LogoWithTextProps> = () => {
    return (
        <div className="flex  flex-row gap-2 min-w-fit">
            <Image src={Logo} alt="" width={64} height={64} />
            <div className="flex flex-col">
                <span className="text-[32px] font-light -tracking-[0.96px]">
                    <span className="font-black -tracking-[0.96px]">E</span>
                    -Comm
                </span>
                <span className="text-xs font-normal tracking-[5.04px] text-[#070707]">
                    Online Store
                </span>
            </div>
        </div>
    )
}
export default LogoWithText
