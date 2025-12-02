'use client'
import { useRouter } from '@/navigation'
import { ArrowLeft2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { ReactNode } from 'react'

type Props = {
    title?: ReactNode
    icon?: ReactNode
    url?: string
    subTitle?: string
}

export default function Title({ title, url, subTitle, icon }: Props) {
    const t = useTranslations()
    const router = useRouter()

    const handleClick = () => {
        router.push(url as any)
    }
    return (
        <div className="relative flex flex-col items-start justify-between gap-2 lg:mb-7">
            {typeof title === 'string' ? (
                <div className="relative flex w-full items-center gap-2">
                    {icon ?? ''}

                    <h2 className="text-base font-bold capitalize text-grayscale-950 lg:text-2xl">
                        {title}
                    </h2>

                    {url && (
                        <button
                            type="button"
                            onClick={handleClick}
                            className="absolute end-0 flex items-center gap-x-1 text-nowrap border-b border-transparent text-xs font-medium text-primary-600 duration-200 hover:border-primary-600 max-lg:border-primary-600 lg:text-base"
                        >
                            {t('view-all')}{' '}
                            <ArrowLeft2
                                className="max-lg:hidden ltr:rotate-180"
                                size={20}
                            />
                        </button>
                    )}
                </div>
            ) : (
                title
            )}
            {subTitle && (
                <p className="text-base text-grayscale-700 max-lg:text-xs">
                    {subTitle}
                </p>
            )}
        </div>
    )
}
