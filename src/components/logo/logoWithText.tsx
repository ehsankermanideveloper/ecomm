import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import Link from 'next/link'

interface LogoWithTextProps {}

const LogoWithText: FC<LogoWithTextProps> = () => {
    return (
        <Link href={'/'}>
            <div className="flex min-w-fit flex-row gap-2">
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
        </Link>
    )
}
export default LogoWithText
