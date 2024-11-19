'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { useAddresses } from '@/queries/addresses/addresses'
import { selectCart } from '@/redux/cart/cartSlice'
import { Add, Location } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import { useSelector } from 'react-redux'
import NewAddress from '../../../../dashboard/addresses/NewAddress/NewAddress'
import ChooseAnAddress from '../ChooseAnAddress'
import useDir from '@/hooks/useDir'

interface SelectedAddressProps {}

const SelectedAddress: FC<SelectedAddressProps> = ({}) => {
    const t = useTranslations()
    const translateCheckout = useTranslations('checkoutProduct')
    const dir = useDir()
    const cartData = useSelector(selectCart)
    const { addresses } = useAddresses()
    const cart = cartData?.cart

    return (
        <section className="flex flex-col items-start justify-start gap-1">
            <span className="text-sm font-medium text-[#a5a5a5]">
                {t('delivery-information')}
            </span>
            <div className="flex w-full flex-row items-center justify-start gap-2">
                <Modal2
                    className="w-full"
                    modalName={t('address-choose')}
                    trigger={
                        <Button
                            disabled={addresses?.result?.length === 0}
                            variant="outline"
                            className="flex h-fit w-full min-w-[300px] flex-row justify-between gap-2 rounded-xl border-[0.0625rem] border-[#ACC6CD] bg-[#fff] text-base font-normal text-base-black shadow-xs"
                        >
                            <span className="line-clamp-1 max-w-[70vw] lg:max-w-full">
                                {cart?.address?.postalAddress ??
                                    t('address-select')}
                            </span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                            >
                                <g clip-path="url(#clip0_2491_19218)">
                                    <path
                                        d="M6.06016 5.99992C6.2169 5.55436 6.52626 5.17866 6.93347 4.93934C7.34067 4.70002 7.81943 4.61254 8.28495 4.69239C8.75047 4.77224 9.17271 5.01427 9.47688 5.3756C9.78106 5.73694 9.94753 6.19427 9.94683 6.66659C9.94683 7.99992 7.94683 8.66659 7.94683 8.66659M8.00016 11.3333H8.00683M14.6668 7.99992C14.6668 11.6818 11.6821 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.6821 1.33325 14.6668 4.31802 14.6668 7.99992Z"
                                        stroke="#7FA8B1"
                                        stroke-width="1.33333"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_2491_19218">
                                        <rect
                                            width="16"
                                            height="16"
                                            fill="white"
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                        </Button>
                    }
                    component={addresses?.result ? ChooseAnAddress : NewAddress}
                />

                <Modal2
                    trigger={
                        <Button className="h-11 w-11 rounded-lg bg-primary-50 p-3 text-[#2B59C3]">
                            <Add size="1.25rem" />
                        </Button>
                    }
                    modalName={
                        <div>
                            <div className="flex aspect-square w-14 items-center justify-center rounded-full bg-primary-50">
                                <div className="flex aspect-square w-10 items-center justify-center rounded-full bg-primary-100">
                                    <Location
                                        size={20}
                                        className="text-primary-600"
                                    />
                                </div>
                            </div>

                            <div className="mt-5">
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {t('address-edit')}
                                </p>
                                <p className="text-sm font-medium text-grayscale-700">
                                    {translateCheckout('address-message')}
                                </p>
                            </div>
                        </div>
                    }
                    component={NewAddress}
                    className="top-0 max-w-2xl lg:top-[50%]"
                />
            </div>
            <span className="mt-1 text-lg font-medium text-[#3e5f66]">
                {cart?.address?.name}
            </span>
        </section>
    )
}
export default SelectedAddress
