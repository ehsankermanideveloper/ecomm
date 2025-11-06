'use client'
import { useRouter } from '@/navigation'
import { ArrowLeft2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { ReactNode } from 'react'

type Props = { title?: ReactNode; url?: string; subTitle?: string }

export default function Title({ title, url, subTitle }: Props) {
    const t = useTranslations()
    const router = useRouter()

    const handleClick = () => {
        router.push(url as any)
    }
    return (
        <div className="mb-4 flex items-end justify-between lg:mb-7">
            <div className="space-y-2">
                {typeof title === 'string' ? (
                    <h2 className="text-base font-bold capitalize leading-tight text-grayscale-950 lg:text-[2rem]">
                        {title}
                    </h2>
                ) : (
                    title
                )}
                {subTitle && (
                    <p className="text-base text-grayscale-700">{subTitle}</p>
                )}
            </div>
            {url && (
                <button
                    type="button"
                    onClick={handleClick}
                    className="flex items-center gap-1 text-base font-medium text-primary-600 underline-offset-4 hover:underline lg:text-2xl"
                >
                    {t('view-all')}{' '}
                    <ArrowLeft2 className="ltr:rotate-180" size={20} />
                </button>
            )}
        </div>
    )
}
