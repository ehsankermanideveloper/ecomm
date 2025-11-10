'use client'
import { useRouter } from '@/navigation'
import { ArrowLeft2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'

type Props = { title?: string; url?: string; subTitle?: string }

export default function Title({ title, url, subTitle }: Props) {
    const t = useTranslations()
    const router = useRouter()

    const handleClick = () => {
        router.push(url as any)
    }
    return (
        <div className="mb-4 flex items-start justify-between lg:mb-6">
            <div className="text-grayscale-950">
                <h2 className="text-xl font-bold capitalize leading-tight lg:text-2xl">
                    {title}
                </h2>
                {subTitle && (
                    <p className="mt-2 text-base font-medium text-grayscale-700">
                        {subTitle}
                    </p>
                )}
            </div>
            {url && (
                <button
                    type="button"
                    onClick={handleClick}
                    className="flex gap-2 px-5 py-2 text-sm font-semibold text-primary-600"
                >
                    {t('view-more')}
                    <ArrowLeft2 size="20" />
                </button>
            )}
        </div>
    )
}
