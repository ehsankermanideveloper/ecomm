import { FC, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Copy, Messages2 } from 'iconsax-react'

import { Separator } from '@/components/ui/separator'

interface ISocialModalData {
    description?: string
}

const SocialModalData: FC<ISocialModalData> = ({
    description,
}: ISocialModalData) => {
    const t = useTranslations()

    const currentURL = window.location.href
    const [isCopy, setIsCopy] = useState(false)

    const dataSocials = [
        {
            name: 'facebook',
            image: '/images/icons/facebook.png',
            link: `https://www.facebook.com/sharer/sharer.php?u=${currentURL}`,
        },
        {
            name: 'x',
            image: '/images/icons/x.png',
            link: `https://twitter.com/intent/tweet?url=${currentURL}`,
        },
        {
            name: 'whatsup',
            image: '/images/icons/whatsup.png',
            link: `https://api.whatsapp.com/send/?text=${currentURL}`,
        },
        {
            name: 'instagram',
            image: '/images/icons/instagram.png',
            link: 'https://www.instagram.com/',
        },
        {
            name: 'telegram',
            image: '/images/icons/telegram.png',
            link: `https://t.me/share/url?url=${currentURL}`,
        },
    ]

    const copyURL = () => {
        setIsCopy(true)
        navigator.clipboard
            .writeText(decodeURIComponent(currentURL))
            .then(() => {
                setTimeout(() => {
                    setIsCopy(false)
                }, 2000)
            })
            .catch((err) => {
                console.error('Error copying address: ', err)
            })
    }

    return (
        <div className="flex flex-col gap-4 py-6">
            <div className="hidden flex-col gap-4 px-6 md:flex">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                    <Messages2 size={20} />
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-lg font-semibold text-grayscale-950">
                        {t('share')}
                    </span>
                    <span className="text-sm text-grayscale-700">
                        {description ?? t('share-title')}
                    </span>
                </div>
            </div>

            <span className="text-center text-lg font-bold text-grayscale-950 md:hidden">
                {t('share')}
            </span>

            <Separator />

            <div className="flex flex-col gap-5 px-6">
                <div className="flex gap-4">
                    {dataSocials?.map((social) => (
                        <a
                            href={social.link}
                            key={social.name}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                src={social.image}
                                alt={social.name}
                                className="aspect-square w-16"
                            />
                        </a>
                    ))}
                </div>

                <div className="flex items-center rounded-lg border border-grayscale-300 bg-base-white">
                    <span
                        dir="ltr"
                        className="flex min-w-0 flex-1 items-center border-l border-grayscale-300 px-3 py-2.5"
                    >
                        <span className="truncate text-left text-base text-grayscale-600">
                            {decodeURIComponent(currentURL)}
                        </span>
                    </span>

                    <button
                        className="flex items-center gap-2 px-4 py-2.5 text-grayscale-700"
                        onClick={copyURL}
                    >
                        {isCopy ? (
                            <span className="text-sm font-semibold">
                                {t('copied')}
                            </span>
                        ) : (
                            <>
                                <span className="text-sm font-semibold">
                                    {t('copy')}
                                </span>
                                <Copy size="20" />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SocialModalData
