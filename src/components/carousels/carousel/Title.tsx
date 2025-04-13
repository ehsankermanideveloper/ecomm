'use client'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'

type Props = { title?: string; url?: string; subTitle?: string }

export default async function Title({ title, url, subTitle }: Props) {
    const t = useTranslations()
    const router = useRouter()

    const handleClick = () => {
        router.push(url as any)
    }
    return (
        <div className="mb-4 flex items-end justify-between text-black lg:mb-7">
            <div>
                <p className="text-xl font-bold capitalize leading-tight lg:text-[2rem]">
                    {title}
                </p>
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
