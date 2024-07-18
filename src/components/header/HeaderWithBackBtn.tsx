import type { FC } from 'react'
import { Button } from '../ui/button'
import { ArrowLeft } from 'iconsax-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface HeaderWithBackBtnProps {
    className?: string
    onClickBack?: () => void
    urlLink?: string
    title?: string
}

const HeaderWithBackBtn: FC<HeaderWithBackBtnProps> = ({
    urlLink,
    onClickBack,
    className,
    title,
}) => {
    return (
        <div
            className={cn(
                'flex flex-row items-center justify-between pt-6 lg:hidden',
                className
            )}
        >
            <Link href={urlLink ?? ''}>
                <Button variant="ghost" onClick={onClickBack}>
                    <ArrowLeft size={24} />
                </Button>
            </Link>
            <span className="text-xl font-semibold text-[#000]">{title}</span>
            <div className="w-6" />
        </div>
    )
}
export default HeaderWithBackBtn
