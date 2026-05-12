import Image from '@/components/image'
import { ElementType } from 'react'

type Props = {
    image: string
    title?: string
    TagTitle?: ElementType
}

export default function Card({ image, title, TagTitle = 'h2' }: Props) {
    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-full border-[2px] border-grayscale-100 p-1 duration-200">
                <Image
                    src={image}
                    alt={title ?? ''}
                    priority={false}
                    width={96}
                    height={96}
                    className="aspect-square w-20 rounded-full bg-grayscale-100 p-4 duration-200 lg:w-32 lg:p-7"
                />
            </div>
            <TagTitle className="line-clamp-2 w-20 overflow-hidden text-ellipsis text-center text-sm font-medium text-black lg:text-lg">
                {title}
            </TagTitle>
        </div>
    )
}
