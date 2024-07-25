import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import type { FC } from 'react'

type BreadcrumbItemType = {
    title: string
    url: string
}

interface BreadcrumbProps {
    data: BreadcrumbItemType[]
    className?: string
}

const Breadcrumb: FC<BreadcrumbProps> = ({ data, className }) => {
    const isLast = (index: number) => (data.length === index + 1 ? true : false)

    return (
        <div
            className={cn(
                'flex flex-row justify-start items-center gap-2 text-sm font-normal text-[#4b737e]',
                className
            )}
        >
            <Link href={'/'}>Home page</Link>

            {data.map((item, index) => (
                <>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                    >
                        <path
                            d="M2.99994 8.00181L12.9981 7.99989M12.9981 7.99989L10.3063 5.30712M12.9981 7.99989L10.3063 10.6927"
                            stroke="#4B737E"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    {isLast(index) ? (
                        <span className="text-[#070707]">{item.title}</span>
                    ) : (
                        <Link href={item.url}>{item.title}</Link>
                    )}
                </>
            ))}
        </div>
    )
}
export default Breadcrumb
