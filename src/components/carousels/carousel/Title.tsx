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
        <div className="mb-4 flex items-start justify-between gap-2 md:mb-6">
            <div className="text-grayscale-950">
                <h2 className="text-base font-semibold capitalize leading-tight md:text-2xl md:font-bold">
                    {title}
                </h2>
                {subTitle && (
                    <p className="mt-2 text-xs font-normal text-grayscale-700 md:text-base">
                        {subTitle}
                    </p>
                )}
            </div>
            {url && (
                <button
                    type="button"
                    onClick={handleClick}
                    className="flex min-w-[84px] justify-end gap-2 px-1 py-1 text-xs font-semibold text-primary-600 md:text-sm"
                >
                    {t('view-more')}
                    <ArrowLeft2 size="20" className="hidden md:block" />
                </button>
            )}
        </div>
    )
}
