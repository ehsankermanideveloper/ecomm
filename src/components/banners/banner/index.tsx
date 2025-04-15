import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import Image from 'next/image'

import { ReactNode } from 'react'

type Props = {
    image: string
    query: string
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
            href={{
                pathname: '/search',
                query: { q: props?.query },
            }}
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
