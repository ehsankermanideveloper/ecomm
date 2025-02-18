import { useRouter } from '@/navigation'
import { ArrowLeft } from 'iconsax-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import type { FC } from 'react'

interface BackButtonMobileProps {
    className?: string
    url?: string
}

const BackButtonMobile: FC<BackButtonMobileProps> = ({ className, url }) => {
    const router = useRouter()
    const { locale } = useParams()
    if (url)
        return (
            <Link
                href={`/${locale}/${url}`}
                className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm"
            >
                <ArrowLeft
                    className="text-2xl rtl:rotate-180"
                    color="#2F3237"
                />
            </Link>
        )
    return (
        <button
            className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm"
            onClick={() => router.back()}
        >
            <ArrowLeft className="text-2xl rtl:rotate-180" color="#2F3237" />
        </button>
    )
}
export default BackButtonMobile
