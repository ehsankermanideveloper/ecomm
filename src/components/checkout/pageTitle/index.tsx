import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ArrowLeft } from 'iconsax-react'
import type { FC, ReactNode } from 'react'

interface PageTitleProps {
    title: string | ReactNode
    className?: string
    backUrl?: string
}

const PageTitle: FC<PageTitleProps> = ({ title, className, backUrl }) => {
    if (backUrl)
        return (
            <div className="flex flex-row items-center justify-start gap-4">
                <Link
                    // @ts-expect-error
                    href={backUrl}
                    className="rtl:rotate-180"
                >
                    <ArrowLeft className="h-8 w-8 text-gray-950" />
                </Link>
                <h1
                    className={cn(
                        'col-span-12 p-4 pt-6 text-xl font-bold text-base-black lg:text-3xl',
                        className
                    )}
                >
                    {title}
                </h1>
            </div>
        )
    return (
        <h1
            className={cn(
                'col-span-12 p-4 pt-6 text-xl font-bold text-base-black lg:text-3xl',
                className
            )}
        >
            {title}
        </h1>
    )
}
export default PageTitle
