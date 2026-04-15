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
                // @ts-expect-error
                href={url}
                className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm"
            >
                <ArrowLeft
                    className="text-2xl rtl:rotate-180"
                    color="#0B0B0B"
                />
            </Link>
        )
    return (
        <button
            className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm"
            onClick={() => router.back()}
        >
            <ArrowLeft className="text-2xl rtl:rotate-180" color="#0B0B0B" />
        </button>
    )
}
export default BackButtonMobile
