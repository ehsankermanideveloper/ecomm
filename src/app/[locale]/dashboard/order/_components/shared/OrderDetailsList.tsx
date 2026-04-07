'use client'
import CardOrderOnDetails from '@/components/cards/CardOrder/CardOrderOnDetails'
import { CreateTicket } from '@/components/ticketing'
import { cn } from '@/lib/utils'

import cancelOrder from '@/queries/order/cancelOrder'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { useMutation } from '@tanstack/react-query'
import { More, Trash } from 'iconsax-react'
import { useParams, useRouter } from 'next/navigation'
import {
    createContext,
    Dispatch,
    SetStateAction,
    useCallback,
    useRef,
    useState,
} from 'react'

import BankPaymentConfirmation from '@/components/checkout/paymentPending/BankPaymentConfirmation'
import BackButtonMobile from '@/components/mobileLayout/BackButtonMobile'
import Modal2 from '@/components/modals/modal2'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import toCamelCaseCase from '@/lib/toCamelCaseCase'
import { OrderItems, OrderStatusTypeEnum } from '@/queries/order/type'
import useBankTransfer from '@/queries/order/useBankTransfer'
import useBankTransferRemaining from '@/queries/order/useBankTransferRemaining'
import useOrderList from '@/queries/order/useOrderCount'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { useTranslations } from 'next-intl'

import BankTransferTable from './BankTransferTable'
import CreateStripePaymentLink from './CreateStripePaymentLink'
import ShippingInfo from './ShippingInfo'
import ShowFieldValue from './ShowFieldValue'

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

export default function OrderDetailsList() {
    const t = useTranslations()
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const createTicketRef = useRef<HTMLButtonElement | null>(null)
    const router = useRouter()
    const { locale, slug, code } = useParams()

    const { orderCounts, orders } = useOrderList()

    const { result, refetch } = useOrderDetails(code as string)

    const cancelMutation = useMutation({
        mutationKey: ['cancel order'],
        mutationFn: cancelOrder,
        onSuccess: async (res) => {
            if (res?.success) {
                await orders.refetch()
                await orderCounts.refetch()
                await refetch()
                router.push(`/${locale}/dashboard/order`)
            }
        },
    })

    const paymentMethod = result?.paymentMethod

    const { data: remainingData } = useBankTransferRemaining(
        paymentMethod?.handlerName === 'BANK_TRANSFER' ? (code as string) : ''
    )

    const { data: bankTransferData, refetch: bankTransferRefetch } =
        useBankTransfer(
            paymentMethod?.handlerName === 'BANK_TRANSFER'
                ? (code as string)
                : ''
        )

    const cart = result?.cart
    const createdAt = result?.createdAt ?? ''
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
        cancelMutation.mutateAsync(code as string, {
            onSuccess: (res) => {
                if (res.success) {
                    orders.refetch()
                    orderCounts.refetch()
                    refetch()
                }
            },
        })
    }

    const valueContext = {
        repurchase,
        setRepurchase,
        returnList,
        setReturnList,
    }

    // const { data: orderHistory, refetch } = useQuery({
    //     queryKey: ['getOrderHistory', id],
    //     queryFn: async ({ queryKey }) => {
    //         const id = queryKey[1]
    //         return await getOrderHistory((id as string) ?? '')
    //     },
    // })

    const handleCreateTicket = () => {
        if (createTicketRef.current) {
            createTicketRef.current.click()
        }
    }

    const bankTransferHandleOnClose = useCallback(() => {
        bankTransferRefetch()
    }, [bankTransferRefetch])

    const BankPaymentComponent = useCallback(
        (props: { handleClose: () => void }) => (
            <BankPaymentConfirmation
                handleClose={props.handleClose}
                orderDate={createdAt}
                orderCode={code as string}
                className="z-20 -mt-6 h-full w-full px-4"
            />
        ),
        [createdAt, code]
    )

    const CancelModal = () => (
        <div className="relative w-full p-6">
            <div className="absolute -top-8 start-6 flex aspect-square w-12 items-center justify-center rounded-full bg-error-50">
                <div className="flex aspect-square w-8 items-center justify-center rounded-full bg-error-100">
                    <Trash className="h-5 w-5 text-error-600" />
                </div>
            </div>
            <div className="flex flex-col gap-4 pt-6">
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('order-cancel')}
                </p>
                <p className="text-sm text-grayscale-700">
                    {t('order-cancel-message')}
                </p>
                <div className="flex justify-end gap-2">
                    <Button
                        variant="outline"
                        onClick={() => setIsModalOpen(false)}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleCancel}
                        disabled={cancelMutation.isPending}
                    >
                        {cancelMutation.isPending ? t('pending') : t('confirm')}
                    </Button>
                </div>
            </div>
        </div>
    )

    return (
        <cardOrderContext.Provider value={valueContext}>
            <CreateTicket
                trigger={
                    <Button
                        id="createTicket"
                        ref={createTicketRef}
                        className="hidden"
                        variant="ghost"
                    >
                        {t('createTicket')}
                    </Button>
                }
                refSubject={`${t('order-ticket')}: ${result?.orderCode}`}
                refId={result?.id}
                refType={TicketTypeEnum.ORDER}
                className="max-w:bottom-0! lg:h-[85vh]"
            />
            <div className="sticky top-0 flex w-full items-center justify-between border-b border-grayscale-100 bg-white py-2">
                <BackButtonMobile
                    className="lg:hidden"
                    // url={`/dashboard/order/${slug}`}
                />

                <span className="flex flex-row items-center gap-2 font-bold max-lg:me-auto max-lg:ms-4 lg:text-2xl">
                    {slug && !code
                        ? ` ${toCamelCaseCase(slug as string)} ${t('order')}`
                        : t('order-details')}
                </span>

                {paymentMethod?.handlerName === 'BANK_TRANSFER' &&
                    (status?.type === 1 || status?.type === 2) && (
                        <Modal2
                            onClose={bankTransferHandleOnClose}
                            trigger={
                                <button
                                    disabled={
                                        remainingData?.result?.remaining
                                            ?.paymentDue?.fixed?.value === 0
                                    }
                                    className={cn(
                                        'absolute end-16 top-8 -translate-y-1/2 rounded-lg bg-primary-100 px-2 py-2 text-sm text-primary-500 lg:px-5',
                                        {
                                            'cursor-not-allowed opacity-50':
                                                remainingData?.result?.remaining
                                                    ?.paymentDue?.fixed
                                                    ?.value === 0,
                                        }
                                    )}
                                >
                                    <span className="hidden lg:inline">
                                        {t('bank-submit')}
                                    </span>
                                    <span className="lg:hidden">
                                        {t('transfer')}
                                    </span>
                                </button>
                            }
                            modalName=""
                            component={BankPaymentComponent}
                            className="h-auto w-full px-0 lg:max-h-[90%] lg:max-w-md"
                            componentProps={{
                                className: 'h-[100vh] max-w-lg border-none',
                                maxHeightForm: '57vh',
                            }}
                        />
                    )}

                <Popover>
                    <PopoverTrigger asChild>
                        <Button className="h-12 w-12 rounded-full bg-white p-0 shadow-sm lg:rounded-lg lg:bg-gray-100">
                            <More className="rotate-90 text-gray-950" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-[10.5rem] p-1">
                        <div className="grid">
                            <Button
                                variant="ghost"
                                onClick={handleCreateTicket}
                            >
                                {t('createTicket')}
                            </Button>
                            {/* buttons */}
                            {status?.type === OrderStatusTypeEnum.PENDING &&
                                !bankTransferData?.result?.length && (
                                    <Modal2
                                        open={isModalOpen}
                                        onClose={() => setIsModalOpen(false)}
                                        trigger={
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={() =>
                                                    setIsModalOpen(true)
                                                }
                                            >
                                                {t('order-cancel')}
                                            </Button>
                                        }
                                        component={<CancelModal />}
                                        className="max-w-md"
                                    />
                                )}
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            {/* <div className="flex items-center justify-between border-b border-grayscale-100 py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>

                <button
                    type="button"
                    className="shadow-[0px 1px 2px 0px #1018280D] rounded-md border border-[#F4B2AD] px-3.5 py-2 text-sm font-semibold text-[#AA332B] shadow"
                >
                    Online Payment
                </button>
            </div> */}

            <div className="flex flex-col items-start gap-2 py-2 text-lg font-medium text-[#888888] lg:flex-row lg:items-center lg:gap-6 lg:py-6">
                <ShowFieldValue
                    className="w-full justify-between lg:w-auto"
                    fieldTitle={`${t('order-date')}:`}
                    fieldValue={
                        <ShowDateAndTime date={result?.createdAt} showDate />
                    }
                />
                <ShowFieldValue
                    className="w-full justify-between lg:w-auto"
                    fieldTitle={`${t('order-code')}:`}
                    fieldValue={result?.orderCode}
                />
                <ShowFieldValue
                    className="w-full justify-between lg:w-auto"
                    fieldTitle={`${t('order-total')}:`}
                    fieldValue={
                        <ShowPrice
                            price={{
                                fixed: result?.cart?.invoice?.total?.fixed,
                            }}
                        />
                    }
                />

                {paymentMethod?.handlerName === 'BANK_TRANSFER' &&
                    (status?.type === 1 || status?.type === 2) && (
                        <div className="ms-auto flex flex-row justify-start gap-1 text-sm text-error-500">
                            {t('order-balance')}:{' '}
                            <span className="font-bold">
                                <ShowPrice
                                    price={{
                                        fixed: remainingData?.result?.remaining
                                            ?.paymentDue?.fixed,
                                    }}
                                />
                            </span>
                        </div>
                    )}
                {result?.orderCode &&
                    paymentMethod?.handlerName === 'STRIPE' &&
                    result?.paymentStatus !== 'PAID' && (
                        <CreateStripePaymentLink
                            orderCode={result?.orderCode}
                        />
                    )}
            </div>
            <div className="flex flex-col-reverse lg:flex-col">
                <div className="grid w-full grid-cols-12 justify-between gap-4 divide-y-2 py-4 lg:divide-x-2 lg:divide-y-0 rtl:lg:divide-x-reverse">
                    <div className="col-span-12 flex flex-col justify-start gap-4 lg:col-span-6">
                        <span className="py-3 text-base font-bold text-gray-950">
                            {t('delivered-details')}
                        </span>
                        <ShowFieldValue
                            fieldTitle={`${t('delivery-receiver')}:`}
                            fieldValue={address?.name}
                        />
                        <ShowFieldValue
                            fieldTitle={`${t('phone-number')}:`}
                            fieldValue={address?.phone}
                        />
                        {/* <ShowFieldValue
                            fieldTitle={`${t('country')}:`}
                            className="gap-6 lg:gap-0"
                            fieldValue={address?.country.name}
                        />
                        <ShowFieldValue
                            fieldTitle={`${t('state')}:`}
                            className="gap-6 lg:gap-0"
                            fieldValue={address?.state.name}
                        />
                        <ShowFieldValue
                            fieldTitle={`${t('city')}:`}
                            className="gap-6 lg:gap-0"
                            fieldValue={address?.city.name}
                        /> */}
                        <ShowFieldValue
                            fieldTitle={`${t('address')}:`}
                            className="gap-6 lg:gap-0"
                            fieldValue={address?.additionalForAddress}
                        />
                    </div>

                    <div className="col-span-12 flex flex-col justify-start gap-4 lg:col-span-6 lg:ps-4">
                        <span className="py-3 text-base font-bold text-gray-950">
                            {t('order-summary')}
                        </span>
                        <ShowFieldValue
                            fieldTitle={t('cost-item')}
                            fieldValue={
                                <ShowPrice
                                    price={{
                                        fixed: result?.cart?.invoice?.subTotal
                                            ?.fixed,
                                    }}
                                />
                            }
                        />
                        <ShowFieldValue
                            fieldTitle={t('off')}
                            fieldValue={
                                <ShowPrice
                                    price={{
                                        fixed: result?.cart?.invoice?.discount
                                            ?.fixed,
                                    }}
                                />
                            }
                        />
                        <ShowFieldValue
                            fieldTitle={t('shipping-cost')}
                            fieldValue={
                                result?.cart?.invoice?.shipmentAndHandling
                                    ?.fixed?.value ? (
                                    <ShowPrice
                                        price={{
                                            fixed: result?.cart?.invoice
                                                ?.shipmentAndHandling?.fixed,
                                        }}
                                    />
                                ) : (
                                    'Free'
                                )
                            }
                        />
                        <ShowFieldValue
                            fieldTitle={`${t('tax')}(${result?.cart?.invoice?.vatPercent?.fixed?.value}%)`}
                            fieldValue={
                                <ShowPrice
                                    price={{
                                        fixed: result?.cart?.invoice?.vat
                                            ?.fixed,
                                    }}
                                />
                            }
                        />
                        <ShowFieldValue
                            fieldTitle={t('order-total')}
                            fieldValue={
                                <ShowPrice
                                    price={{
                                        fixed: result?.cart?.invoice?.total
                                            ?.fixed,
                                    }}
                                />
                            }
                        />
                        <ShowFieldValue
                            fieldTitle={t('payment-method')}
                            fieldValue={result?.paymentMethod?.description}
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <section className="lg:hidden">
                        <ShippingInfo order={result} cart={cart} />
                    </section>

                    {/* @ts-ignore */}
                    {result && <CardOrderOnDetails order={result} />}
                    {/* {status?.type !== OrderStatusTypeEnum.CANCELLED && (
                        <div className="mt-10 flex items-center gap-6">
                            {status?.type &&
                                status.type === OrderStatusTypeEnum.DELIVERED &&
                                !repurchase && (
                                    <button
                                        type="button"
                                        className={`w-full rounded-md border border-[#2024E2] bg-[#2024E2] py-2.5 font-semibold text-white`}
                                        style={{
                                            boxShadow: `0px 1px 2px 0px #1018280D`,
                                        }}
                                        onClick={handleReturn}
                                    >
                                        {t('repurchase-goods')}
                                    </button>
                                )}

                            {repurchase && (
                                <ButtonModal
                                    activeModal="returnOrderModal"
                                    query="?orderCode=st-code-12345"
                                    className={cn(
                                        `rounded-md border border-[#2024E2] bg-[#2024E2] px-[10.5rem] py-2.5 font-semibold text-white`,
                                        returnList.length
                                            ? ''
                                            : 'pointer-events-none opacity-30'
                                    )}
                                    style={{
                                        boxShadow: `0px 1px 2px 0px #1018280D`,
                                    }}
                                >
                                    {t('returning')}
                                </ButtonModal>
                            )}
                        </div>
                    )} */}
                </div>
            </div>

            {bankTransferData?.result &&
                bankTransferData?.result?.length > 0 && (
                    <div className="mb-5 rounded-2xl border p-4">
                        <p className="text-lg font-bold text-grayscale-950">
                            {t('bank-details')}
                        </p>
                        <div className="mt-5 overflow-hidden rounded-2xl border">
                            {bankTransferData?.result &&
                            bankTransferData?.result?.length > 0 ? (
                                <BankTransferTable
                                    data={bankTransferData.result}
                                />
                            ) : (
                                <></>
                            )}
                        </div>
                    </div>
                )}

            {/* {status?.type === OrderStatusTypeEnum.DELIVERED && (
                <div className="mt-10 flex items-center gap-6">
                    {!repurchase && (
                        <button
                            type="button"
                            className={`w-full rounded-md border border-[#2B59C3] bg-[#2B59C3] py-2.5 font-semibold text-white`}
                            style={{
                                boxShadow: `0px 1px 2px 0px #1018280D`,
                            }}
                            onClick={handleReturn}
                        >
                            {t('repurchase-goods')}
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
                            {t('returning')}
                        </ButtonModal>
                    )}
                </div>
            )} */}
        </cardOrderContext.Provider>
    )
}
