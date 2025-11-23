'use client'

import { Button } from '@/components/ui/button'
import { IoShareSocialOutline } from 'react-icons/io5'
import Modal2 from '../modal2'
import SocialModalData from './SocialModalData'
import { useMediaQuery } from 'usehooks-ts'
import { Share } from 'iconsax-react'

interface IProps {
    label?: string
}

export default function ModalShareLinkSocial({ label }: IProps) {
    const isMdLower = useMediaQuery('(max-width: 768px)')

    return (
        <>
            <Modal2
                className="p-0 md:max-w-lg"
                direction={isMdLower ? 'bottom' : ''}
                component={<SocialModalData />}
                trigger={
                    !!label ? (
                        <Button className="justify-start gap-2 bg-base-white p-3 text-grayscale-950">
                            <Share size="20" />
                            <span className="text-sm font-semibold">
                                {label}
                            </span>
                        </Button>
                    ) : (
                        <Button
                            className="h-11 w-11 rounded-full bg-base-white p-0 text-grayscale-700 shadow-sm"
                            type="button"
                            title="Share This Product"
                        >
                            <IoShareSocialOutline size={22} />
                        </Button>
                    )
                }
            />
        </>
    )
}
