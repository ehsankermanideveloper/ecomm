'use client'
import { cardOrderContext } from '@/components/dashboard/order/details'
import { CheckBox } from '@/components/form'
import Image from '@/components/image'
import { Link } from '@/navigation'
import { OrderItems } from '@/queries/order/type'
import { useContext, useEffect } from 'react'

export default function CardOrderItem({
    id,
    product,
    productInstance,
    qty,
    status,
    store,
}: OrderItems) {
    const ctx = useContext(cardOrderContext)
    const repurchase = ctx?.repurchase
    const setRepurchase = ctx?.setRepurchase
    const returnList = ctx?.returnList
    const setReturnList = ctx?.setReturnList

    const colors = productInstance?.fieldsValue.filter(
        (v) => v.type === 'color'
    )[0]

    const handleCheckbox = (e: any) => {
        if (e.currentTarget.checked) {
            setReturnList([...returnList, productInstance?.id])
        } else {
            setReturnList(returnList?.filter((v) => v !== productInstance?.id))
        }
    }

    return (
        <div className="flex items-center gap-3">
            {repurchase && <CheckBox onChange={(e) => handleCheckbox(e)} />}
            <div className="flex w-full items-center gap-4">
                <div className="overflow-hidden rounded-md">
                    <Image
                        src={'/images/dashboard/shoes.png'}
                        alt=""
                        width={72}
                        height={72}
                    />
                </div>

                <div className="flex flex-1 gap-2.5 text-[#252525]">
                    <div className="flex flex-col gap-1.5">
                        <p className="text-base font-semibold">
                            {productInstance?.title}
                        </p>

                        <div className="flex items-center gap-4 text-sm font-medium">
                            <div className="flex items-center gap-1 text-[#888888]">
                                Color:
                                <span
                                    className="ms-1 aspect-square w-4 rounded-full"
                                    style={{ backgroundColor: colors?.value }}
                                />
                                <span>{colors?.value}</span>
                            </div>

                            {false && <span>12 Month Warranty</span>}

                            <Link
                                href={`/store/${store?.code}`}
                                className="text-[#C69B08] underline"
                            >
                                {store?.name}
                            </Link>
                        </div>
                    </div>

                    <span className="ms-auto text-lg font-bold">
                        {productInstance?.price}$
                    </span>
                </div>
            </div>
        </div>
    )
}
