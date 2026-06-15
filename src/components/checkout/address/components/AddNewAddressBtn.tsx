'use client'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Add, LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import useResponsive from '@/lib/useResponsive'
import { useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useState, type FC, type ReactNode } from 'react'
import AddNewAddressModal from './AddNewAddressModal'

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
                'flex flex-row items-center justify-center gap-2 rounded-lg bg-primary-50 px-4 py-2.5 text-[#2024E2]',
                className
            )}
            onClick={() => setIsOpen(true)}
        >
            <LocationAdd size="1.25rem" />
            {t('address-add-new')}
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
        <ResponsiveModal
            open={isOpen}
            trigger={triggerComponent ?? <Trigger />}
            onOpenChange={setIsOpen}
            modalName={isDesktop ? undefined : t('address-add-new')}
            onClose={() => setIsOpen(false)}
            desktopWidth="max-w-[40rem]"
            desktopHeight="max-h-[92vh]"
            mobileBodyScroll
            className="z-[99]"
            contentClassName="flex flex-col h-full overflow-auto"
        >
            {(props) => (
                <div className="flex h-full w-full flex-col">
                    <AddNewAddressModal
                        onClose={() => {
                            props.handleClose()
                            setIsOpen(false)
                            getData()
                            refetch()
                        }}
                        className={cn(
                            'h-full ',
                            isDesktop ? 'px-4' : 'px-0'
                        )}
                        addToCart={addToCart}
                    />
                </div>
            )}
        </ResponsiveModal>
    )
}
export default AddNewAddressBtn
