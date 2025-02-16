'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { Location } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import NewAddress from '../../../../dashboard/addresses/NewAddress/NewAddress'
import ChooseAnAddress from '../ChooseAnAddress'
import CustomModal from '@/components/modals/CustomModal'

interface SelectedAddressProps {}

const SelectedAddress: FC<SelectedAddressProps> = ({}) => {
    const t = useTranslations()
    const { cart, getData } = useCartActions()
    const { addresses } = useAddresses()

    if (cart?.address)
        return (
            <div className="grid grid-cols-12 rounded-2xl border-[2px] border-l-grayscale-200 p-4">
                <div className="col-span-2 lg:col-span-1 flex h-fit w-fit flex-row items-center justify-center rounded-full bg-primary-50 p-2">
                    <Location
                        size="2.3rem"
                        variant="Outline"
                        className="rounded-full bg-primary-100 p-1 text-primary-500"
                    />
                </div>
                <section className="col-span-10 lg:col-span-11 flex flex-col items-start justify-start gap-1">
                    <span className="flex flex-col items-start justify-start text-sm font-medium text-grayscale-950">
                        <span>
                            {` ${cart?.address?.postalAddress} ,
                                    ${cart?.address?.additionalForAddress}`}
                        </span>

                        <span>{cart?.address?.name}</span>
                    </span>
                    <div className="flex w-full flex-row items-center justify-start gap-1  lg:gap-6">
                        <CustomModal
                            className="w-full"
                            modalName={''}
                            trigger={
                                <Button
                                    disabled={addresses?.result?.length === 0}
                                    variant="ghost"
                                    className="text-primary-600 underline px-0"
                                >
                                    {t('Change-Address')}
                                </Button>
                            }
                            component={(props) => {
                                if (addresses?.result)
                                    return (
                                        <ChooseAnAddress
                                            handleClose={props?.handleClose}
                                        />
                                    )
                                return (
                                    <NewAddress
                                        handleClose={props.handleClose}
                                        addToCart
                                    />
                                )
                            }}
                        />
                        <div className="h-[70%] w-[2px] bg-grayscale-300" />
                        <CustomModal
                            onClose={getData}
                            componentProps={{ address: cart?.address }}
                            trigger={
                                <Button
                                    variant="ghost"
                                    className="text-primary-600 underline px-0"
                                >
                                    {t('Edit-Address')}
                                </Button>
                            }
                            modalName={''}
                            component={(props) => (
                                <NewAddress
                                    handleClose={props.handleClose}
                                    address={cart?.address}
                                    addToCart
                                />
                            )}
                            className="top-0 max-w-[40rem] lg:top-[50%] lg:h-[85vh]"
                        />
                    </div>
                </section>
            </div>
        )
    return null
}
export default SelectedAddress
