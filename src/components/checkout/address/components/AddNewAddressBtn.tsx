'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Add, LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import useResponsive from '@/lib/useResponsive'
import { useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useState, type FC, type ReactNode } from 'react'
import AddNewAddressModal from './AddNewAddressModal'
import CustomModal from '@/components/modals/CustomModal'

interface AddNewAddressBtnProps {
    addToCart?: boolean
    isResponsive?: boolean
    className?: string
    triggerComponent?: ReactNode
    onClose?: () => void
}

const AddNewAddressBtn: FC<AddNewAddressBtnProps> = ({
    className,
    triggerComponent,
    isResponsive,
    addToCart,
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { refetch } = useAddresses()
    const { getData } = useCartActions()

    const [isOpen, setIsOpen] = useState(false)

    const ButtonDesktop = () => (
        <Button
            className={cn(
                'flex flex-row items-center justify-center gap-2 rounded-lg bg-primary-50 px-4 py-2.5 text-[#2B59C3]',
                className
            )}
            onClick={() => setIsOpen(true)}
        >
            <LocationAdd size="1.25rem" />
            {t('New-Address')}
        </Button>
    )
    const Trigger = () =>
        isResponsive ? (
            isDesktop ? (
                <ButtonDesktop />
            ) : (
                <Button
                    variant="default"
                    className="fixed bottom-24 end-7 z-50 h-14 w-14 rounded-full p-0 lg:hidden"
                    onClick={() => setIsOpen(true)}
                >
                    <Add size={50} />
                </Button>
            )
        ) : (
            <ButtonDesktop />
        )

    return (
        <CustomModal
            open={isOpen}
            trigger={triggerComponent ?? <Trigger />}
            modalName={''}
            onClose={() => setIsOpen(false)}
            component={(props) => (
                <div className="w-full pb-56 lg:pb-0">
                    <AddNewAddressModal
                        onClose={() => {
                            props.handleClose()
                            setIsOpen(false)
                            getData.mutate()
                            refetch()
                        }}
                        className="px-4"
                        addToCart={addToCart}
                    />
                </div>
            )}
            className="z-[99] h-full lg:h-fit max-h-[100vh] max-w-[40rem] overflow-y-auto px-0 lg:max-h-[92vh]"
        />
    )
}
export default AddNewAddressBtn
