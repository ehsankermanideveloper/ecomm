'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import useLoading from '@/hooks/useLoading'
import { useCartActions } from '@/queries/cart/useCart'
import { AvailablePaymentMethod } from '@/redux/cart/cartSlice'
import { type FC } from 'react'

interface SelectPaymentProps {
    availablePaymentMethods?: AvailablePaymentMethod[]
    selectedPaymentMethodId?: string
}

const SelectPayment: FC<SelectPaymentProps> = ({
    availablePaymentMethods = [],
    selectedPaymentMethodId,
}) => {
    const dir = useDir()
    const { setLoading } = useLoading()
    const { partialAddInfo } = useCartActions()
    return (
        <RadioGroup
            value={selectedPaymentMethodId}
            className="flex flex-col justify-start gap-3"
            onValueChange={async (e) => {
                setLoading(true)
                await partialAddInfo({ paymentMethodId: e }).then((res) => {
                    if (res.success) setLoading(false)
                })
            }}
            dir={dir}
        >
            {availablePaymentMethods?.map((payment) => {
                return (
                    <label
                        className="flex gap-4"
                        key={payment?.id}
                        htmlFor={payment?.id}
                    >
                        <RadioGroupItem
                            disabled={!payment?.active}
                            value={payment?.id}
                            id={payment?.id}
                            className="mt-4"
                        />

                        <div className="flex flex-1 cursor-pointer flex-row justify-start gap-3 rounded-2xl border border-grayscale-200 p-4">
                            <div className="flex flex-col justify-start gap-1 text-grayscale-950">
                                <p className="flex flex-row justify-start gap-2 text-sm font-semibold">
                                    {payment?.name}
                                </p>
                                <span className="text-xs font-medium text-grayscale-700">
                                    {payment?.description}
                                </span>
                            </div>
                        </div>
                    </label>
                )
            })}
        </RadioGroup>
    )
}
export default SelectPayment
