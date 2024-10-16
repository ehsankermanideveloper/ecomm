import { cn } from '@/lib/utils'
import { Link, useRouter } from '@/navigation'
import { ArrowLeft } from 'iconsax-react'
import type { FC } from 'react'

interface BackButtonMobileProps {
    className?: string
    url?: string
}

const BackButtonMobile: FC<BackButtonMobileProps> = ({ className, url }) => {
    const router = useRouter()
    if (url)
        return (
            <Link
                href={url}
                className={cn(
                    'flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm',
                    className
                )}
            >
                <ArrowLeft className="text-2xl" color="#2F3237" />
            </Link>
        )
    return (
        <button
            className={cn(
                'flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm',
                className
            )}
            onClick={router.back}
        >
            <ArrowLeft className="text-2xl" color="#2F3237" />
        </button>
    )
}
export default BackButtonMobile
