import { Link } from '@/navigation'
import Image from '@/components/image'
import { CarouselCategoriesGroupTypeData } from '.'

export default function Card(props: CarouselCategoriesGroupTypeData) {
    return (
        <div className="flex h-full flex-col items-center gap-6 rounded-[1.25rem] bg-gray-50 p-2 lg:p-4">
            <Link
                href={props?.category?.href as any}
                className="text-center text-sm font-semibold text-grayscale-950 lg:text-lg"
            >
                {props?.category?.name}
            </Link>
            <div className="relative grid h-full w-full grid-cols-2 gap-x-3 gap-y-6">
                {props?.children?.map((item) => (
                    <Link
                        key={item.id}
                        href={item?.href as any}
                        className="relative flex flex-col items-center gap-2 px-2"
                    >
                         <Image
                   loading="lazy"
                            priority={false}
                            src={item?.image?.link as string}
                            alt={item?.image?.alt || item?.name || ''}
                            width={320}
                            height={320}
                            h_={320}
                            w_={320}
                            sizes="(min-width: 1024px) min(45%, 320px), 45vw"
                            className="aspect-[136/120] w-full rounded-xl"
                            unoptimized
                        />
                        <span className="line-clamp-1 text-sm">
                            {item.name}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    )
}
