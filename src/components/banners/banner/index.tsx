import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import Image from 'next/image'

type Props = {
    image: string
    query?: string
    className?: string
    classImage?: string
}
export default function Banner({ query, className, image, classImage }: Props) {
    return (
        <Link
            href={{
                pathname: `/`,
                query,
            }}
            className={cn(
                'relative block flex-grow overflow-hidden rounded-lg lg:rounded-3xl',
                className
            )}
        >
             <Image
                   loading="lazy"
                src={image}
                alt=""
                className={cn('h-full w-full', classImage)}
                width={1080}
                height={358}
                quality={100}
            />
        </Link>
    )
}
