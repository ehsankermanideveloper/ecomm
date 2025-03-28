import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import { useState, type FC, type ReactNode } from 'react'
import AddNewAddressModal from './AddNewAddressModal'

interface AddNewAddressBtnProps {
    addToCart?: boolean
    className?: string
    triggerComponent?: ReactNode
    onClose?: () => void
}

const AddNewAddressBtn: FC<AddNewAddressBtnProps> = ({
    className,
    triggerComponent,
    onClose,
}) => {
    const t = useTranslations()
    const [isOpen, setIsOpen] = useState(false)
    return (
        <Modal2
            open={isOpen}
            trigger={
                triggerComponent ?? (
                    <Button
                        className={cn(
                            'flex flex-row items-center justify-center gap-2 rounded-lg bg-primary-50 p-3 text-[#2B59C3]',
                            className
                        )}
                        onClick={() => setIsOpen(true)}
                    >
                        <LocationAdd size="1.25rem" />
                        {t('New-Address')}
                    </Button>
                )
            }
            modalName=""
            onClose={onClose}
            component={
                <div className="h-full overflow-y-auto">
                    <div className="relative flex flex-col px-4 py-3">
                        <div className="-mt-2 mb-2 flex aspect-square w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                            <div className="flex aspect-square w-9 items-center justify-center rounded-full bg-primary-100">
                                <LocationAdd size={20} />
                            </div>
                        </div>
                        <div>
                            <p className="text-lg font-semibold">
                                {t('address-add-new')}
                            </p>
                            <p className="text-sm font-medium text-grayscale-700">
                                {t('address-add-new-here')}
                            </p>
                        </div>
                    </div>
                    {/* <NewAddress addToCart={addToCart} /> */}
                    <AddNewAddressModal
                        onClose={() => setIsOpen(false)}
                        className="px-4"
                    />
                </div>
            }
            className="h-[92vh] max-w-[40rem] px-0"
        />
    )
}
export default AddNewAddressBtn
