'use client'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'iconsax-react'
import type { FC } from 'react'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import useDir from '@/hooks/useDir'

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
    const dir = useDir()
    return (
        <div
            className={cn(
                'flex flex-row items-center justify-between pt-6 lg:hidden',
                className
            )}
            dir={dir}
        >
            <Link
                // @ts-expect-error
                href={urlLink ?? ''}
            >
                <Button variant="ghost" onClick={onClickBack}>
                    <ArrowLeft size="1.5rem" className="rtl:rotate-180" />
                </Button>
            </Link>
            <span className="text-xl font-semibold text-[#000]">{title}</span>
            <div className="w-6" />
        </div>
    )
}
export default HeaderWithBackBtn
