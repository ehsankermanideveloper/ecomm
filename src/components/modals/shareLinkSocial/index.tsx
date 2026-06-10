'use client'

import { Button } from '@/components/ui/button'
import { IoShareSocialOutline } from 'react-icons/io5'
import Modal2 from '../modal2'
import SocialModalData from './SocialModalData'
import { useMediaQuery } from 'usehooks-ts'
import { Share } from 'iconsax-react'
import { cn } from '@/lib/utils'

interface IProps {
    label?: string
    className?: string
    description?: string
    triggerClassName?: string
}

export default function ModalShareLinkSocial({
    label,
    className,
    triggerClassName,
    description,
}: IProps) {
    const isMdLower = useMediaQuery('(max-width: 768px)')

    return (
        <>
            <Modal2
                className={cn('p-0 md:max-w-lg', className)}
                direction={isMdLower ? 'bottom' : undefined}
                component={<SocialModalData description={description} />}
                trigger={
                    !!label ? (
                        <Button
                            className={cn(
                                'justify-start gap-2 bg-base-white p-3 text-grayscale-950',
                                triggerClassName
                            )}
                        >
                            <Share size="20" />
                            <span className="text-sm font-semibold">
                                {label}
                            </span>
                        </Button>
                    ) : (
                        <Button
                            className={cn(
                                'h-11 w-11 rounded-full bg-base-white p-0 text-grayscale-700 shadow-sm',
                                triggerClassName
                            )}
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
