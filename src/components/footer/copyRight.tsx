'use client'
import { Facebook, Instagram, Youtube } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'

interface CopyRightProps {}

const CopyRight: FC<CopyRightProps> = ({}) => {
    const copyright = useTranslations('footer.copyright')
    return (
        <div className="border-t border-grayscale-300 bg-grayscale-200">
            <ContainerPrimary className="flex flex-row items-center justify-between py-4 text-sm">
                <div className="flex items-center gap-3">
                    <img src="/logo-black.svg" alt="" />
                    <span>{copyright('title')}</span>
                </div>
                <div className="flex items-center">
                    <div className="flex items-center gap-4 border-e border-grayscale-700 px-3 text-grayscale-950 opacity-30">
                        <Instagram size={20} variant="Bold" />
                        <Youtube size={20} variant="Bold" />
                        <Facebook size={20} variant="Bold" />
                    </div>
                    <SelectLanguage variant="secondary" />
                </div>
            </ContainerPrimary>
        </div>
    )
}
export default CopyRight
