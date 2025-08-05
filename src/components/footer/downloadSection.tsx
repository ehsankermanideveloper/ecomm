'use client'

import type { FC } from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'
import Logo from '../../../public/logo.svg'
import LogoFA from '../../../public/logofa.svg'
import ContainerPrimary from '../containers/primary'
import { useTranslations } from 'next-intl'
import useLocale from '@/hooks/useLocale'
interface DownloadSectionProps {}

const DownloadSection: FC<DownloadSectionProps> = ({}) => {
    const { locale } = useLocale()
    const t = useTranslations()
    return (
        <div className="bg-[#EEEEEE]">
            <ContainerPrimary className="flex flex-row items-center justify-between py-8 text-sm">
                <span className="flex flex-row items-center gap-6 text-2xl font-black text-[#1a1a1a]">
                    <Image
                        src={locale?.localeCode === 'en' ? Logo : LogoFA}
                        alt=""
                        width={64}
                        height={64}
                        priority={false}
                    />
                    {t('title')}
                </span>
                <span className="flex flex-row gap-6">
                    {/* <Button>Download for ios</Button> */}
                    <Button>
                        <a
                            href="https://lian.storage.c2.liara.space/application_release/android/BSLA%20web%200.0.1.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            download={true}
                        >
                            {t('download-for-android')}
                        </a>
                    </Button>
                </span>
            </ContainerPrimary>
        </div>
    )
}
export default DownloadSection
