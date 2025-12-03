'use client'
import useSupport from '@/queries/settings/useSupport'
import { Facebook, Instagram } from 'iconsax-react'
import { useState, type FC } from 'react'
import { useTimeout } from 'usehooks-ts'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'
import Telegram from '../icons/telegram'

interface CopyRightProps {}

const CopyRight: FC<CopyRightProps> = ({}) => {
    const { data } = useSupport()

    const socials = data?.result?.social

    const [show, setShow] = useState(false)
    useTimeout(() => setShow(true), 1000)
    if (!show) return null

    return (
        <div className="border-t border-grayscale-300 bg-grayscale-200">
            <ContainerPrimary className="flex flex-row items-center justify-between py-4 text-sm">
                <div className="flex items-center gap-3">
                    <img src="/footerLogo.png" alt="" />
                    <span>{data?.result?.copyRight}</span>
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
