import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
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
                <div className="flex -space-x-10" dir="ltr">
                    <Location
                        size={48}
                        variant="Bold"
                        className="text-primary-200"
                    />
                    <Location
                        size={48}
                        variant="Outline"
                        className="z-10 text-primary-600"
                    />
                </div>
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
                <div className="flex -space-x-10" dir="ltr">
                    <Call
                        size={48}
                        variant="Bold"
                        className="rotate-[8deg] text-primary-200"
                    />
                    <Call
                        size={48}
                        variant="Outline"
                        className="z-10 text-primary-600"
                    />
                </div>
            )}
            {type === 'mailto' && (
                <div className="flex -space-x-10" dir="ltr">
                    <Sms
                        size={48}
                        variant="Bold"
                        className="text-primary-200"
                    />
                    <Sms
                        size={48}
                        variant="Outline"
                        className="z-10 text-primary-600"
                    />
                </div>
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
                    {formatAfghanPhoneNumber(value)}
                </span>
            </div>
        </Link>
    )
}
