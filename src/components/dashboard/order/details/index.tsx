'use client'
import React, {
    createContext,
    Dispatch,
    SetStateAction,
    useEffect,
    useState,
} from 'react'
import CardOrder from '@/components/cards/orders'
import { format } from 'date-fns'
import { Link, useRouter } from '@/navigation'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { ArrowLeft, More, ReceiptDiscount } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { useMutation, useQuery } from '@tanstack/react-query'
import cancelOrder from '@/queries/order/cancelOrder'
import { cn } from '@/lib/utils'
import ButtonModal from '@/components/buttons/modal'
import Modal from '@/components/modals/modal'
import ModalOrderReturn from '@/components/modals/order-return'
import { CreateTicket } from '@/components/ticketing'

import HelpCircle from '@/components/icons/helpCircle'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { Button } from '@/components/ui/button'
import { getOrderHistory } from '@/queries/order/getOrderHistory'
import TrackingHistory from '../TrackingHistory'
import { OrderItems, OrderStatusTypeEnum } from '@/queries/order/type'
import OrderReceipt from '../OrderReceipt'
import BackButtonMobile from '@/components/mobileLayout/BackButtonMobile'

type CardOrderContext = {
    repurchase: boolean
    setRepurchase: Dispatch<SetStateAction<boolean>>
    returnList: OrderItems[]
    setReturnList: Dispatch<SetStateAction<OrderItems[]>>
}
export const cardOrderContext = createContext<CardOrderContext>({
    repurchase: false,
    returnList: [],
    setRepurchase: () => {},
    setReturnList: () => {},
})

export default function OrderDetails() {
    const router = useRouter()
    const { slug, code } = useParams()

    const cancelMutation = useMutation({
        mutationKey: ['cancel order'],
        mutationFn: cancelOrder,
        onSuccess: (res) => {
            if (res?.success) router.push('/dashboard/order/current')
        },
    })

    const { result } = useOrderDetails(code as string)

    const cart = result?.cart
    const createdAt = result?.createdAt
    const transactionCode = result?.orderCode
    const items = result?.items
    const status = result?.status
    const trackingCode = result?.orderCode
    const deliveryAt = result?.deliveredAt
    const id = result?.id
    const instanceStatusType = result?.instanceStatusType
    const address = result?.cart?.address

    const [repurchase, setRepurchase] = useState(false)
    const [returnList, setReturnList] = useState<OrderItems[]>([])

    const handleReturn = () => {
        if (!repurchase) setRepurchase(true)
    }
    const handleCancel = () => {
        cancelMutation.mutate(code as string)
    }

    const valueContext = {
        repurchase,
        setRepurchase,
        returnList,
        setReturnList,
    }

    const { data: orderHistory, refetch } = useQuery({
        queryKey: ['getOrderHistory', id],
        queryFn: async ({ queryKey }) => {
            const id = queryKey[1]
            return await getOrderHistory((id as string) ?? '')
        },
    })

    return (
        <cardOrderContext.Provider value={valueContext}>
            <div className="flex w-full items-center justify-between border-b border-grayscale-100 pb-4">
                <BackButtonMobile url="/dashboard/order/current" />

                <span className="text-2xl font-bold">{` ${slug} Order`}</span>

                <More className="rotate-90" />
            </div>

            <div className="flex items-center justify-between border-b border-grayscale-100 py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>

                <button
                    type="button"
                    className="shadow-[0px 1px 2px 0px #1018280D] rounded-md border border-[#F4B2AD] px-3.5 py-2 text-sm font-semibold text-[#AA332B] shadow"
                >
                    Online Payment
                </button>
                <CreateTicket
                    trigger={
                        <Button className="flex aspect-square h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:h-12 lg:w-12">
                            <HelpCircle />
                        </Button>
                    }
                    refSubject={`create ticket for order: ${result?.orderCode}`}
                    refId={result?.id}
                    refType={TicketTypeEnum.ORDER}
                />
            </div>

            <div className="flex items-center gap-6 border-b border-grayscale-100 py-4 text-lg font-medium text-[#888888]">
                <div>
                    <span>Date add: </span>
                    <span className="text-[#252525]">
                        {result?.createdAt &&
                            format(
                                new Date(result?.createdAt),
                                'dd / MM / yyyy'
                            )}
                    </span>
                </div>

                <div>
                    <span>Order code: </span>
                    <span className="text-[#252525]">{result?.orderCode}</span>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-grayscale-100 py-4 text-lg font-medium text-[#888888]">
                <div>
                    <span>Receiver delivery: </span>
                    <span className="text-[#252525]">{address?.name}</span>
                </div>

                <div>
                    <span>Location: </span>
                    <span className="text-[#252525]">
                        {address?.postalAddress}
                    </span>
                </div>

                <div className="w-full">
                    <span>Phone Number: </span>
                    <span className="text-[#252525]"> {address?.phone}</span>
                </div>
            </div>

            <div className="flex items-center gap-6 border-b border-grayscale-100 py-4 text-lg font-medium text-[#888888]">
                <div>
                    <span>Price: </span>
                    <span className="text-[#252525]">
                        ${result?.cart?.invoice?.totalPrice}
                    </span>
                </div>

                <div>
                    <span>Profit Purchase: </span>
                    <span className="text-[#252525]">$35.94</span>
                </div>

                <div>
                    <span>Shipping cost (based on weight and volume): </span>
                    <span className="text-[#252525]">$20.00</span>
                </div>
            </div>

            <div className="mt-6">
                {/* @ts-ignore */}
                <CardOrder
                    {...{
                        cart,
                        createdAt,
                        items,
                        transactionCode,
                        status,
                        trackingCode,
                        deliveryAt,
                        id,
                        instanceStatusType,
                    }}
                />
            </div>

            {/* buttons */}
            {status?.type !== OrderStatusTypeEnum.CANCELLED && (
                <div className="mt-10 flex items-center gap-6">
                    {status?.type >= OrderStatusTypeEnum.DELIVERED &&
                        !repurchase && (
                            <button
                                type="button"
                                className={`rounded-md border border-[#2B59C3] bg-[#2B59C3] px-[10.5rem] py-2.5 font-semibold text-white`}
                                style={{
                                    boxShadow: `0px 1px 2px 0px #1018280D`,
                                }}
                                onClick={handleReturn}
                            >
                                Repurchase goods
                            </button>
                        )}

                    {repurchase && (
                        <ButtonModal
                            activeModal="returnOrderModal"
                            query="?orderCode=st-code-12345"
                            className={cn(
                                `rounded-md border border-[#2B59C3] bg-[#2B59C3] px-[10.5rem] py-2.5 font-semibold text-white`,
                                returnList.length
                                    ? ''
                                    : 'pointer-events-none opacity-30'
                            )}
                            style={{
                                boxShadow: `0px 1px 2px 0px #1018280D`,
                            }}
                        >
                            Returning
                        </ButtonModal>
                    )}

                    <div className="h-11 border-l border-[#E7E7E7]" />

                    {status?.type < OrderStatusTypeEnum.SHIPPED && (
                        <button
                            type="button"
                            className="rounded-md border border-[#FDF4F3] bg-[#FDF4F3] px-[10.5rem] py-2.5 font-semibold text-[#AA332B]"
                            style={{
                                boxShadow: `0px 1px 2px 0px #1018280D`,
                            }}
                            onClick={handleCancel}
                        >
                            Cancel Order
                        </button>
                    )}
                </div>
            )}

            <Modal
                modalName="returnOrderModal"
                component={<ModalOrderReturn id={result?.id} />}
                className="lg:max-w-xl"
            />
            {orderHistory?.result && (
                <TrackingHistory
                    className="rounded-xl bg-white p-4"
                    data={orderHistory?.result}
                />
            )}
        </cardOrderContext.Provider>
    )
}
