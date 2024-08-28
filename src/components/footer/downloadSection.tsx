import type { FC } from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
interface DownloadSectionProps {}

const DownloadSection: FC<DownloadSectionProps> = ({}) => {
    return (
        <div className="bg-[#EEEEEE] opacity-30">
            <div className="m-auto flex max-w-[1440px] flex-row items-center justify-between py-8 text-sm">
                <span className="flex flex-row items-center gap-6 text-2xl font-black text-[#1a1a1a]">
                    <Image src={Logo} alt="" width={64} height={64} />
                    Download E-Comme Applications
                </span>
                <span className="flex flex-row gap-6">
                    <Button>Download for ios</Button>
                    <Button>Download for Android</Button>
                </span>
            </div>
        </div>
    )
}
export default DownloadSection
