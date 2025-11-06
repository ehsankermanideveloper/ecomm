'use client'
import { useRouter } from '@/navigation'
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
        <div className="mb-4 flex items-end justify-between text-black lg:mb-7">
            <div>
                {typeof title === 'string' ? (
                    <h2 className="text-base font-bold capitalize leading-tight lg:text-[2rem]">
                        {title}
                    </h2>
                ) : (
                    title
                )}
                {subTitle && (
                    <p className="text-lg text-[#595D62]">{subTitle}</p>
                )}
            </div>
            {url && (
                <button
                    type="button"
                    onClick={handleClick}
                    className="text-base font-medium underline-offset-4 hover:underline lg:text-2xl"
                >
                    {t('view-all')}
                </button>
            )}
        </div>
    )
}
