import { cn } from '@/lib/utils'
import { FC, ReactNode } from 'react'
import Image from '@/components/image'

interface IPictureProps {
    children?: ReactNode
    className?: string
    src?: string
    alt?: string
    caption?: string
}

export const Picture: FC<IPictureProps> = (props) => {
    return (
        <figure
            className={cn(
                'relative m-0 aspect-square w-full overflow-hidden rounded-2xl',
                props.className
            )}
        >
             <Image
                   loading="lazy"
                src={props?.src as string}
                alt={props?.alt as string}
                width={360}
                height={360}
                h_={360}
                w_={360}
                sizes="(min-width: 1024px) min(268px, 25vw), (min-width: 420px) 45vw, 70vw"
                className="h-full w-full object-cover"
                unoptimized
            />
            {props?.children}
            {props?.caption && (
                <figcaption className="sr-only">{props.caption}</figcaption>
            )}
        </figure>
    )
}
