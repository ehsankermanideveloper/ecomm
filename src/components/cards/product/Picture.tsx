import { cn } from '@/lib/utils'
import { FC, ReactNode } from 'react'
import Image from '@/components/image'

interface IPictureProps {
    children?: ReactNode
    className?: string
    src?: string
    alt?: string
}

export const Picture: FC<IPictureProps> = (props) => {
    return (
        <div
            className={cn(
                'relative aspect-square w-full overflow-hidden rounded-2xl',
                props.className
            )}
        >
            <Image
                src={props?.src || ''}
                alt={props?.alt || ''}
                width={360}
                height={360}
                className="h-full w-full object-cover"
            />
            {props?.children}
        </div>
    )
}
