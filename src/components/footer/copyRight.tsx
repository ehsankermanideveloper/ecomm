'use client'
import { Facebook, Instagram } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'
import useSupport from '@/queries/settings/useSupport'

const Telegram = () => (
    <svg
        width={17}
        height={17}
        viewBox="0 0 512 512"
        className="overflow-hidden rounded"
    >
        <rect width="512" height="512" rx="15%" fill="#2f3237 " />
        <path fill="#c8daea" d="M199 404c-11 0-10-4-13-14l-32-105 245-144" />
        <path fill="#a9c9dd" d="M199 404c7 0 11-4 16-8l45-43-56-34" />
        <path
            fill="#f6fbfe"
            d="M204 319l135 99c14 9 26 4 30-14l55-258c5-22-9-32-24-25L79 245c-21 8-21 21-4 26l83 26 190-121c9-5 17-3 11 4"
        />
    </svg>
)

interface CopyRightProps {}

const CopyRight: FC<CopyRightProps> = ({}) => {
    const t = useTranslations()
    const { data } = useSupport()

    const socials = data?.result?.social

    return (
        <div className="border-t border-grayscale-300 bg-grayscale-200">
            <ContainerPrimary className="flex flex-row items-center justify-between py-4 text-sm">
                <div className="flex items-center gap-3">
                    <img src="/footerLogo.png" alt="" />
                    <span>{t('copyright')}</span>
                </div>
                <div className="flex items-center">
                    <div className="flex items-center gap-4 border-e border-grayscale-700 px-3 text-grayscale-950">
                        {socials?.map((item) => (
                            <a
                                key={item?.name}
                                href={item?.link}
                                target="_blank"
                            >
                                {item?.name === 'instagram' && (
                                    <Instagram size={20} variant="Bold" />
                                )}
                                {item?.name === 'facebook' && (
                                    <Facebook size={20} variant="Bold" />
                                )}
                                {item?.name === 'telegram' && <Telegram />}
                            </a>
                        ))}
                    </div>
                    <SelectLanguage variant="secondary" />
                </div>
            </ContainerPrimary>
        </div>
    )
}
export default CopyRight
