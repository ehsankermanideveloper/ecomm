'use client'

import GoogleProvider from '@/appProviders/GoogleProvider'
import Loading from '@/components/loading/Loading'
import { formatDateStandard } from '@/lib/utils'
import { formatDateSafe } from '@/utils/date'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import {
    MobileOrderDetailHeader,
    OrderActions,
    OrderDetailHeader,
    OrderItems,
    OrderStepperSection,
    OrderSummary,
    TimelineSection,
} from '../../../_components'
import {
    DeliveryAddress,
    InvoiceModal,
    RefundDetails,
} from '../../../_components/details'
import {
    CancelOrderModal,
    ChangePaymentMethodModal,
    StripePaymentModal,
} from '../../../_components/shared'
import ChooseRefundPaymentMethodModal from "../../../_components/shared/reject-order/ChooseRefundPaymentMethodModal"
import BankTransferReceiptModal from '../../../_components/shared/BankTransferReceiptModal'
import PaymentDetailsModal from '../../../_components/shared/PaymentDetailsModal'
import WriteReviewModal from '../../../_components/shared/WriteReviewModal'
import { OrderDetailActionsDesktop, OrderDetailActionsMobile } from './_components/OrderDetailActions'
import { useChangePaymentSubmit } from './_hooks/useChangePaymentSubmit'
import { useModals } from './_hooks/useModals'
import {
    useFormatDate,
    useInvoice,
    useOrderData,
    useOrderMenuItems,
    useOrderStatus,
    usePaymentHistory,
    useStatusBadges,
} from './_hooks/useOrderData'
import { DEFAULT_TIMELINE_ENTRY } from './constants'

export default function OrderDetailsPage() {
    const t = useTranslations()
    // Get order code from URL
    const params = useParams()
    const router = useRouter()
    const code = params.code as string
    const locale = (params.locale as string) || 'fa-AF'
    const [isStripePaymentModalOpen, setIsStripePaymentModalOpen] =
        useState(false)
    const [isChooseRefundMethodModalOpen, setIsChooseRefundMethodModalOpen] =
        useState(false)

    const { loading, orderData, refetch } = useOrderData(code)

    // Custom hooks for data transformation
    const { formatDate } = useFormatDate()
    const statusBadges = useStatusBadges(orderData)
    const paymentHistory = usePaymentHistory(orderData, formatDate)
    const invoiceData = useInvoice(orderData, formatDate)

    // Order status derived values
    const {
        stepperData,
        isBankTransfer,
        isCashOnDelivery,
        isUnpaid,
    } = useOrderStatus(orderData)

    // Check if order is delivered (instanceStatusType 6 = DELIVERED)
    const isDelivered = orderData?.instanceStatusType === 6

    // Check if order is refunded
    const isRefunded =
        orderData?.statuses?.paymentStatusObject?.value === 'REFUNDED'

    // Button visibility conditions - computed for reusability
    const isActiveOrder = !isRefunded && !isDelivered
    // Show "Change Payment Method" only when API returns canChangePaymentMethod: true
    const canChangePaymentMethod = orderData?.canChangePaymentMethod === true
    const canShowSendReceipt =
        isBankTransfer &&
        isActiveOrder &&
        !!orderData?.paymentDue?.remaining?.paymentDue?.fixed?.value &&
        Number(orderData?.paymentDue?.remaining?.paymentDue?.fixed?.value) !== 0
    const canShowViewInvoice = !!invoiceData

    // Modals and actions from custom hook
    const {
        isInvoiceModalOpen,
        setIsInvoiceModalOpen,
        isBankTransferModalOpen,
        setIsBankTransferModalOpen,
        isWriteReviewModalOpen,
        setIsWriteReviewModalOpen,
        isCancelOrderModalOpen,
        setIsCancelOrderModalOpen,
        isPaymentDetailsModalOpen,
        setIsPaymentDetailsModalOpen,
        paymentDetailsVariant,
        openPaymentDetailsModal,
        isChangePaymentModalOpen,
        setIsChangePaymentModalOpen,
        handleMenuAction,
        handleViewInvoice,
    } = useModals(invoiceData)

    const { handleSubmit: handleChangePaymentSubmit, isRedirecting } =
        useChangePaymentSubmit({
            orderCode: code,
            locale,
            refetch,
            onCloseModal: useCallback(
                () => setIsChangePaymentModalOpen(false),
                [setIsChangePaymentModalOpen]
            ),
            onStripeModalOpen: useCallback(
                () => setIsStripePaymentModalOpen(true),
                []
            ),
        })

    const headerMenuItems = useOrderMenuItems(handleMenuAction, true, orderData)
    const actionsMenuItems = useOrderMenuItems(
        handleMenuAction,
        false,
        orderData
    )

    // Handlers
    const handleMapClick = useCallback(() => {
        // Handle map click
    }, [])

    const handleTimelineSubmit = useCallback(
        (title: string, description: string) => {
            // Handle timeline submission
        },
        []
    )

    const handleFileUpload = useCallback(() => {
        // Handle file upload
    }, [])

    const handlePaymentDetailsClick = useCallback(() => {
        openPaymentDetailsModal('payment')
    }, [openPaymentDetailsModal])

    const handleOpenChooseRefundMethod = useCallback(() => {
        setIsChooseRefundMethodModalOpen(true)
    }, [])

    // Single props object for DeliveryAddress (mobile + desktop instances)
    const deliveryAddressProps = useMemo(
        () => ({
            customerName: orderData?.cart?.address?.name || '',
            address: orderData?.cart?.address?.postalAddress || '',
            phone: orderData?.cart?.address?.phone || '',
            email: '',
            onMapClick: handleMapClick,
            addressData: orderData?.cart?.address,
        }),
        [orderData?.cart?.address, handleMapClick]
    )

    // Show loading state
    if (loading) {
        return <Loading />
    }

    // Show error state if no order data
    if (!orderData) {
        return (
            <div className="flex h-full items-center justify-center">
                <p className="text-grayscale-500">{t('order-error')}</p>
            </div>
        )
    }

    const hasRefundData =
        !isCashOnDelivery &&
        !!orderData.refunds &&
        Object.keys(orderData.refunds as Record<string, unknown>).length > 0

    return (
        <GoogleProvider>
            {isRedirecting && <Loading />}
            <div className="grid flex-1 grid-cols-12 lg:gap-5">
                {/* Left Column - Main Order Details */}
                <div className="order-2 col-span-12 flex flex-col gap-5 lg:order-1 lg:col-span-8">
                    {/* Order Header and Status Section */}
                    <div className="w-full rounded-2xl bg-white p-4">
                        <MobileOrderDetailHeader
                            className="lg:hidden"
                            menuItems={headerMenuItems}
                        />

                        <div className="flex flex-col">
                            <div className="order-2 lg:order-none">
                                <OrderDetailHeader
                                    orderId={orderData.orderCode || ''}
                                    statusBadges={statusBadges}
                                    isDelivered={isDelivered}
                                    estimatedDelivery={
                                        orderData.cart?.scheduleDate
                                            ? formatDateStandard(
                                                  orderData.cart.scheduleDate,
                                                  locale
                                              )
                                            : ''
                                    }
                                    orderDate={formatDateStandard(
                                        orderData.createdAt,
                                        locale
                                    )}
                                />
                            </div>
                            <div className="order-1 lg:order-none">
                                <OrderStepperSection
                                    stepperData={stepperData}
                                    currentStep={stepperData?.currentStep}
                                />
                            </div>
                        </div>

                        <OrderItems
                            items={orderData.items ?? []}
                            orderStatusType={orderData.instanceStatusType}
                        />
                    </div>

                    {/* Mobile Delivery Address */}
                    <div className="w-full rounded-2xl bg-white p-4 lg:hidden">
                        <DeliveryAddress {...deliveryAddressProps} />
                    </div>

                    {/* Order Summary and Payment Section */}
                    <div className="w-full rounded-2xl bg-white p-4">
                        <OrderSummary
                            orderData={orderData}
                            paymentHistory={paymentHistory}
                            onPaymentDetailsClick={handlePaymentDetailsClick}
                            isCOD={isCashOnDelivery}
                            isDelivered={isDelivered}
                        />

                        {/* Desktop action buttons */}
                        <OrderDetailActionsDesktop
                            showSendReceipt={
                                isActiveOrder && canShowSendReceipt
                            }
                            showChangePaymentMethod={
                                isActiveOrder && canChangePaymentMethod
                            }
                            showViewInvoice={canShowViewInvoice}
                            onViewInvoice={handleViewInvoice}
                            onOpenSendReceipt={() =>
                                setIsBankTransferModalOpen(true)
                            }
                            onOpenChangePayment={() =>
                                setIsChangePaymentModalOpen(true)
                            }
                        />
                    </div>

                    {hasRefundData && (
                        <div className="w-full rounded-2xl bg-white p-4">
                            <RefundDetails
                                refunds={orderData.refunds!}
                                canChooseRefundPaymentMethod={
                                    orderData.canChooseRefundPaymentMethod ===
                                    true
                                }
                                invoiceCurrency={
                                    orderData.cart?.invoice?.currency
                                }
                                onChooseRefundMethod={handleOpenChooseRefundMethod}
                                onRefundDetailsClick={() =>
                                    openPaymentDetailsModal('refund')
                                }
                            />
                        </div>
                    )}

                    {/* Timeline Section */}
                    <TimelineSection
                        onSubmit={handleTimelineSubmit}
                        onFileUpload={handleFileUpload}
                        timelineEntry={DEFAULT_TIMELINE_ENTRY}
                    />

                    {/* Mobile sticky action buttons */}
                    <OrderDetailActionsMobile
                        showSendReceipt={isActiveOrder && canShowSendReceipt}
                        showChangePaymentMethod={
                            isActiveOrder && canChangePaymentMethod
                        }
                        showViewInvoice={canShowViewInvoice}
                        onViewInvoice={handleViewInvoice}
                        onOpenSendReceipt={() =>
                            setIsBankTransferModalOpen(true)
                        }
                        onOpenChangePayment={() =>
                            setIsChangePaymentModalOpen(true)
                        }
                    />
                </div>

                {/* Right Column - Actions and Addresses */}
                <div className="order-1 col-span-12 flex h-fit flex-col gap-5 rounded-2xl bg-white p-3 lg:order-2 lg:col-span-4">
                    {/* Support and Actions - Desktop Only */}
                    <div className="hidden lg:block">
                        <OrderActions
                            onSupportClick={() => handleMenuAction('support')}
                            menuItems={actionsMenuItems}
                        />
                    </div>

                    {/* Desktop Delivery Address */}
                    <div className="hidden lg:block">
                        <DeliveryAddress {...deliveryAddressProps} />
                    </div>
                </div>
            </div>

            {/* ==================== Modals ==================== */}

            <ChooseRefundPaymentMethodModal
                orderCode={orderData.orderCode || ''}
                open={isChooseRefundMethodModalOpen}
                onOpenChange={setIsChooseRefundMethodModalOpen}
                onClose={() => setIsChooseRefundMethodModalOpen(false)}
            />

            {/* Write Review Modal */}
            <WriteReviewModal
                open={isWriteReviewModalOpen}
                onClose={() => setIsWriteReviewModalOpen(false)}
            />

            {/* Cancel Order Modal */}
            {orderData && (
                <CancelOrderModal
                    open={isCancelOrderModalOpen}
                    onOpenChange={setIsCancelOrderModalOpen}
                    orderCode={orderData.orderCode || ''}
                    createdAt={orderData.createdAt}
                    paymentMethod={orderData.paymentMethod}
                    paymentType={orderData.paymentType}
                    total={orderData.cart?.invoice?.total}
                    onCancelSuccess={refetch}
                />
            )}

            {/* Invoice Modal */}
            {invoiceData && (
                <InvoiceModal
                    open={isInvoiceModalOpen}
                    onClose={() => setIsInvoiceModalOpen(false)}
                    invoice={invoiceData}
                />
            )}

            {/* Bank Transfer Receipt Modal */}
            <BankTransferReceiptModal
                orderCode={code}
                open={isBankTransferModalOpen}
                onClose={() => setIsBankTransferModalOpen(false)}
                onSuccess={refetch}
                defaultAmount={
                    orderData?.paymentDue?.remaining?.paymentDue?.fixed?.value
                        ? String(
                              orderData.paymentDue.remaining.paymentDue.fixed
                                  .value
                          )
                        : undefined
                }
            />

            {/* Payment Details Modal */}
            <PaymentDetailsModal
                open={isPaymentDetailsModalOpen}
                onClose={() => setIsPaymentDetailsModalOpen(false)}
                orderCode={orderData?.orderCode}
                variant={paymentDetailsVariant}
            />

            <StripePaymentModal
                open={isStripePaymentModalOpen}
                onOpenChange={setIsStripePaymentModalOpen}
                orderCode={code}
                refetch={refetch}
                onPaymentSuccess={() => {
                    setIsStripePaymentModalOpen(false)
                    router.push(
                        `/${locale}/checkout/paymentMethodConfirmed/${code}?method=STRIPE`
                    )
                }}
            />

            {/* Change Payment Method Modal */}
            {orderData && (
                <ChangePaymentMethodModal
                    open={isChangePaymentModalOpen}
                    onOpenChange={setIsChangePaymentModalOpen}
                    orderCode={orderData.orderCode || ''}
                    orderDate={formatDateSafe(orderData.createdAt, locale)}
                    currentPaymentMethodName={
                        orderData.paymentMethod?.name ||
                        orderData.paymentType ||
                        ''
                    }
                    currentPaymentType={orderData.paymentType}
                    totalPrice={orderData.cart?.invoice?.total}
                    remainingAmountPrice={
                        isCashOnDelivery
                            ? orderData.cart?.invoice?.total
                            : orderData.paymentDue?.remaining?.paymentDue
                    }
                    onSubmit={handleChangePaymentSubmit}
                />
            )}
        </GoogleProvider>
    )
}
