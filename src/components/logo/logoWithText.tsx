import type { FC } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import { Link } from '@/navigation'

interface LogoWithTextProps {}

const LogoWithText: FC<LogoWithTextProps> = () => {
    return (
        <Link href={'/'} className="flex min-w-fit flex-row gap-2">
            <Image src={Logo} alt="" width={64} height={64} />
            <div className="flex flex-col">
                <span className="text-[2rem] font-light -tracking-[0.06rem]">
                    <span className="font-black -tracking-[0.06rem]">E</span>
                    -Comm
                </span>
                <span className="text-xs font-normal tracking-[0.315rem] text-[#070707]">
                    Online Store
                </span>
            </div>
        </Link>
    )
}
export default LogoWithText
