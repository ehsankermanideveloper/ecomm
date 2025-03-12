import NewAddress from '@/components/dashboard/addresses/NewAddress/NewAddress'
import CustomModal from '@/components/modals/CustomModal'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import type { FC, ReactNode } from 'react'

interface AddNewAddressBtnProps {
    addToCart?: boolean
    className?: string
    triggerComponent?: ReactNode
    onClose?: () => void
}

const AddNewAddressBtn: FC<AddNewAddressBtnProps> = ({
    addToCart,
    className,
    triggerComponent,
    onClose,
}) => {
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    return (
        <Modal2
            trigger={
                triggerComponent ?? (
                    <Button
                        className={cn(
                            'flex flex-row items-center justify-center gap-2 rounded-lg bg-primary-50 p-3 text-[#2B59C3]',
                            className
                        )}
                    >
                        <LocationAdd size="1.25rem" />
                        {isDesktop && t('New-Address')}
                    </Button>
                )
            }
            modalName={''}
            onClose={onClose}
            component={<NewAddress addToCart={addToCart} />}
            className="top-0 max-w-2xl lg:top-[50%]"
        />
    )
}
export default AddNewAddressBtn
