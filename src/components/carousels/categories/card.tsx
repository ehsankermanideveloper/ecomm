import Image from '@/components/image'

type Props = {
    image: string
    title: string
}

export default function Card({ image, title }: Props) {
    return (
        <>
            <div className="relative flex aspect-square w-24 items-center justify-center overflow-hidden rounded-full bg-[#FFEDEE] duration-200 lg:w-36 lg:bg-[#EDF6FF]">
                <Image
                    src={image}
                    alt={title ?? ''}
                    priority={false}
                    width={96}
                    height={96}
                    className="aspect-square w-16 duration-200 lg:w-36 lg:p-7"
                />
            </div>
            <h2 className="w-20 line-clamp-2 text-ellipsis overflow-hidden text-center text-sm font-medium text-black lg:text-lg">
                {title}
            </h2>
        </>
    )
}
