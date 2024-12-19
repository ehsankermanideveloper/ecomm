import NewAddress from '@/components/dashboard/addresses/NewAddress/NewAddress'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { Add, Location, LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import type { FC } from 'react'

interface AddNewAddressBtnProps {}

const AddNewAddressBtn: FC<AddNewAddressBtnProps> = ({}) => {
    const t = useTranslations()
    const translateCheckout = useTranslations('checkoutProduct')
    const { isDesktop } = useResponsive()

    return (
        <Modal2
            trigger={
                <Button className=" flex flex-row items-center justify-start gap-2  rounded-lg bg-primary-50 p-3 text-[#2B59C3]">
                    <LocationAdd size="1.25rem" />
                    {isDesktop && 'Add Address'}
                </Button>
            }
            modalName={""}
            component={NewAddress}
            className="top-0 max-w-2xl lg:top-[50%]"
        />
    )
}
export default AddNewAddressBtn
