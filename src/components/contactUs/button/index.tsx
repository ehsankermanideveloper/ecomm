import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { Call, Sms } from 'iconsax-react'
import React from 'react'

type Props = {
    type: 'tel' | 'mailto'
    title: string
    value: string
    className?: string
}

export default function ContactUsButton({
    type,
    title,
    value,
    className,
}: Props) {
    return (
        <Link
            // @ts-expect-error
            href={`${type}:${value}`}
            className={cn(
                'group flex items-center gap-3 font-semibold text-grayscale-950',
                className
            )}
        >
            {type === 'tel' ? (
                <Call size={24} className="text-primary-600" variant="Bold" />
            ) : (
                <Sms size={24} className="text-primary-600" variant="Bold" />
            )}
            <div className="flex flex-col items-start gap-1">
                <span>{title}</span>
                <span
                    className="underline-offset-4 group-hover:underline"
                    dir="ltr"
                >
                    {value}
                </span>
            </div>
        </Link>
    )
}
