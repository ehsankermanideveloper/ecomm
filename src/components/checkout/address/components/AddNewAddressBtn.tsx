'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Add, LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import useResponsive from '@/lib/useResponsive'
import { useState, type FC, type ReactNode } from 'react'
import AddNewAddressModal from './AddNewAddressModal'
import { useAppDispatch } from '@/redux/store'
import { getCartData } from '@/redux/cart/cartSlice'
import { useAddresses } from '@/queries/addresses/addresses'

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

    const dispatchFunc = useAppDispatch()
    const [isOpen, setIsOpen] = useState(false)

    const HeaderComponent = () => (
        <div className="relative flex flex-col px-4 py-3">
            <div className="-mt-2 mb-2 flex aspect-square w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <div className="flex aspect-square w-9 items-center justify-center rounded-full bg-primary-100">
                    <LocationAdd size={20} />
                </div>
            </div>
            <div>
                <p className="text-lg font-semibold">{t('address-add-new')}</p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('address-add-new-here')}
                </p>
            </div>
        </div>
    )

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
        <Modal2
            open={isOpen}
            trigger={triggerComponent ?? <Trigger />}
            modalName=""
            onClose={() => setIsOpen(false)}
            component={
                <div className="z-20 h-full overflow-y-auto">
                    <HeaderComponent />
                    {/* <NewAddress addToCart={addToCart} /> */}
                    <AddNewAddressModal
                        onClose={() => {
                            setIsOpen(false)
                            dispatchFunc(getCartData())
                            refetch()
                        }}
                        className="px-4"
                        addToCart={addToCart}
                    />
                </div>
            }
            className="z-[51] h-full max-h-[92vh] max-w-[40rem] px-0"
        />
    )
}
export default AddNewAddressBtn
