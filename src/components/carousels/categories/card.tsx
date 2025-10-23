import Image from '@/components/image'

type Props = {
    image: string
    title: string
}

export default function Card({ image, title }: Props) {
    return (
        <div className=' flex flex-col justify-center gap-2 items-center'>
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-full  duration-200  border-grayscale-100 border-[2px] p-1 ">
                <Image
                
                    src={image}
                    alt={title ?? ''}
                    priority={false}
                    width={96}
                    height={96}
                    className="aspect-square bg-grayscale-100 w-20 duration-200 lg:w-32 lg:p-7 rounded-full p-4"
                />
            </div>
            <h2 className="w-20 line-clamp-2 text-ellipsis overflow-hidden text-center text-sm font-medium text-black lg:text-lg">
                {title}
            </h2>
        </div>
    )
}
