import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import Image from 'next/image'

import { ReactNode } from 'react'

type Props = {
    image: string
    query?: string
    link?: string
    'title-content': ReactNode
    'btn-content'?: ReactNode
    classTitle?: string
    className?: string
    classImage?: string
    classBtn?: string
    classContent?: string
}
export default function Banner(props: Props) {
    return (
        <Link
            //@ts-ignore
            href={`/${props.query}`}
            className={cn(
                'relative block flex-grow overflow-hidden rounded-3xl',
                props?.className
            )}
        >
            <Image
                src={props?.image}
                alt=""
                className={cn('h-full w-full', props?.classImage)}
                width={1080}
                height={358}
                quality={100}
            />
        </Link>
    )
}
