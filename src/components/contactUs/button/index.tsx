import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { Call, Location, Sms } from 'iconsax-react'
import React from 'react'

type Props = {
    type: 'tel' | 'mailto' | 'address'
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
    if (type === 'address')
        return (
            <div className={cn('group flex items-center gap-3', className)}>
                <Location
                    size={48}
                    variant="Outline"
                    className="text-primary-600"
                />
                <div className="flex flex-col items-start">
                    <span className="text-lg text-primary-600">{title}</span>
                    <span className="font-medium text-grayscale-950 underline-offset-4">
                        {value}
                    </span>
                </div>
            </div>
        )

    return (
        <Link
            // @ts-expect-error
            href={`${type}:${value}`}
            className={cn('group flex items-center gap-3', className)}
        >
            {type === 'tel' && (
                <Call
                    size={48}
                    variant="Outline"
                    className="text-primary-600"
                />
            )}
            {type === 'mailto' && (
                <Sms size={48} variant="Outline" className="text-primary-600" />
            )}

            <div className="flex flex-col items-start">
                <span className="text-lg text-primary-600">{title}</span>
                <span
                    className={cn(
                        'font-medium text-grayscale-950 underline-offset-4 group-hover:underline',
                        type === 'mailto' ? 'font-sans' : ''
                    )}
                    dir="ltr"
                >
                    {value}
                </span>
            </div>
        </Link>
    )
}
