'use client'

import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { usePathname } from '@/navigation'
import { Location } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import useSelectedCity from '../hooks/useSelectedCity'
import SelectLocationContent from './SelectLocationContent'

const ShowLocation: FC = () => {
    const { city } = useSelectedCity()
    const t = useTranslations()
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const { isDesktop } = useResponsive()

    useEffect(() => {
        setOpen(false)
    }, [pathname])

    const displayText = city?.name ?? t('select-location')

    return (
        <Modal2
            className="flex-col p-0"
            direction={isDesktop ? 'left' : 'bottom'}
            open={open}
            onClose={() => setOpen(false)}
            modalName=""
            trigger={
                <Button
                    variant="ghost"
                    className="flex cursor-pointer flex-row items-center justify-start gap-1 font-normal hover:!bg-transparent data-[state=open]:!bg-transparent"
                >
                    <Location className="mb-1 h-6 w-6 shrink-0" />
                    <span
                        dir="ltr"
                        className="line-clamp-1 flex max-w-40 flex-row justify-start"
                    >
                        {displayText}
                    </span>
                </Button>
            }
            component={(props) => (
                <SelectLocationContent
                    handleClose={() => {
                        props.handleClose()
                        setOpen(false)
                    }}
                />
            )}
        />
    )
}

export default ShowLocation
