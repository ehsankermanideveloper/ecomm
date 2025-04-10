import { cn } from '@/lib/utils'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'

import { ReactNode } from 'react'

type Props = {
    image: string
    url: string
    'title-content': ReactNode
    'btn-content'?: ReactNode
    classTitle?: string
    className?: string
    classImage?: string
    classBtn?: string
    classContent?: string
}
export default function Banner(props: Props) {
    const locale = useLocale()
    return (
        <Link
            href={locale + props?.url}
            className={cn('relative block flex-grow', props?.className)}
        >
            <Image
                src={props?.image}
                alt=""
                className={cn('h-full w-full', props?.classImage)}
                width={1080}
                height={275}
            />
        </Link>
    )
}
