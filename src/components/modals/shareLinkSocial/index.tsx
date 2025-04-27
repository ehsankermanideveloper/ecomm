'use client'
import { Link } from '@/navigation'
import { Copy, Share } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import Modal2 from '../modal2'
import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function ModalShareLinkSocial({ className }: Props) {
    const t = useTranslations()
    const currentURL = window.location.href
    const [isCopy, setIsCopy] = useState(false)

    const dataSocials = [
        {
            image: '/images/icons/telegram.png',
            link: `https://t.me/share/url?url=${currentURL}`,
        },
        // {
        //     image: '/images/icons/instagram.png',
        //     link: `https://www.instagram.com/sharer/sharer.php?u=${currentURL}`,
        // },
        {
            image: '/images/icons/whatsup.png',
            link: `https://api.whatsapp.com/send/?text=%20${currentURL}`,
        },
        {
            image: '/images/icons/x.png',
            link: `https://twitter.com/intent/tweet?url=${currentURL}`,
        },
        {
            image: '/images/icons/facebook.png',
            link: `https://www.facebook.com/sharer/sharer.php?u=${currentURL}`,
        },
    ]

    const copyURL = () => {
        setIsCopy(true)
        navigator.clipboard
            .writeText(currentURL)
            .then(() => {
                setTimeout(() => {
                    setIsCopy(false)
                }, 1000)
            })
            .catch((err) => {
                console.error('Error copying address: ', err)
            })
    }

    return (
        <>
            {/* <div className="border-b border-[#ddd] px-4 py-2">
                <p className="flex items-center gap-1.5 text-lg font-bold text-black">
                    Share
                </p>
            </div> */}

            <Modal2
                className="h-auto max-w-sm"
                component={
                    <div>
                        <div className="flex flex-col gap-3 border-b border-[#DDDDDD] px-4 py-4">
                            <span className="text-black">
                                {t('share-title')}
                            </span>

                            <div className="flex gap-2.5">
                                {dataSocials?.map((social, index) => (
                                    <Link
                                        // @ts-expect-error
                                        href={social.link}
                                        key={`social-icon-${index}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <img
                                            src={social.image}
                                            alt=""
                                            className="aspect-square w-16"
                                        />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="grid h-16 w-full items-center gap-4 px-4 pb-2 pt-4">
                            <button
                                className="flex items-center justify-center gap-2 rounded-xl border border-[#DDDDDD] py-2 text-base font-semibold text-[#344054]"
                                onClick={copyURL}
                            >
                                {!isCopy ? (
                                    <>
                                        <Copy size="1.25rem" />{' '}
                                        <span>{t('copy-link')}</span>
                                    </>
                                ) : (
                                    t('copied')
                                )}
                            </button>
                        </div>
                    </div>
                }
                modalName={t('share')}
                trigger={
                    <button
                        className={cn(
                            'absolute end-4 top-16 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:w-12',
                            className
                        )}
                        title="Share This Product"
                    >
                        <Share className="aspect-square w-5 lg:w-6" />
                    </button>
                }
            />
        </>
    )
}
