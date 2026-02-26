'use client'

import GoogleProvider from '@/appProviders/GoogleProvider'
import Loading from '@/components/loading/Loading'
import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useCallback, useState, useMemo } from 'react'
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
import BankTransferReceiptModal from '../../../_components/shared/BankTransferReceiptModal'
import CancelOrderModal from '../../../_components/shared/cancel-order/CancelOrderModal'
import PaymentDetailsModal from '../../../_components/shared/PaymentDetailsModal'
import WriteReviewModal from '../../../_components/shared/WriteReviewModal'
import { DeliveryProofData } from '../../../_components/shared/DeliveryProofModal'
import { DEFAULT_TIMELINE_ENTRY } from './constants'
import { useModals } from './hooks/useModals'
import {
    useFormatDate,
    useInvoice,
    useOrderData,
    useOrderMenuItems,
    useOrderStatus,
    usePaymentHistory,
    useStatusBadges,
} from './hooks/useOrderData'

export default function OrderDetailsPage() {
    const t = useTranslations()

    // Get order code from URL
    const params = useParams()
    const code = params.code as string

    // Fetch order data
    const { loading, orderData, bankDetails, refetch } = useOrderData(code)

    // Custom hooks for data transformation
    const { formatDate } = useFormatDate()
    const statusBadges = useStatusBadges(orderData)
    const paymentHistory = usePaymentHistory(orderData, formatDate)
    const invoiceData = useInvoice(orderData, formatDate)

    // Order status derived values
    const { stepperData, isBankTransfer, isCashOnDelivery, isUnpaid } =
        useOrderStatus(orderData)

    // Check if order is delivered (instanceStatusType 6 = DELIVERED)
    const isDelivered = orderData?.instanceStatusType === 6

    // Delivery proof data (fake data for now - API not available yet)
    const deliveryProofData = useMemo<DeliveryProofData | undefined>(() => {
        if (!isDelivered || !orderData) return undefined

        return {
            orderId: '۸۱۲۶۵',
            deliveryStatus: 'تحویل داده شد',
            deliveryDate: 'July 8, 2024 at 9:48 pm',
            recipientName: 'مصطفی فرهادی',
            trackingNumber: 'TQ123456789',
            shippingService: 'پست سلطنتی ردیابی ۴۸',
            weight: '30 کیلوگرم',
            proofImage: undefined,
        }
    }, [isDelivered, orderData])

    // Check if order is refunded
    const isRefunded =
        orderData?.statuses?.paymentStatusObject?.value === 'REFUNDED'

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
        handleMenuAction,
        handleViewInvoice,
    } = useModals(invoiceData)

    // Payment Details Modal state
    const [isPaymentDetailsModalOpen, setIsPaymentDetailsModalOpen] =
        useState(false)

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
        setIsPaymentDetailsModalOpen(true)
    }, [])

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

    return (
        <GoogleProvider>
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
                                    deliveryProofData={deliveryProofData}
                                    estimatedDelivery={formatDate(
                                        orderData.cart?.scheduleDate ||
                                            orderData.deliveredAt
                                    )}
                                    orderDate={formatDate(orderData.createdAt)}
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
                        <DeliveryAddress
                            customerName={orderData.cart?.address?.name || ''}
                            address={
                                orderData.cart?.address?.postalAddress || ''
                            }
                            phone={orderData.cart?.address?.phone || ''}
                            email=""
                            onMapClick={handleMapClick}
                            addressData={orderData.cart?.address}
                        />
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

                        {/* Cash on Delivery - Change Payment Method (only if not delivered and not refunded) */}
                        {!isRefunded &&
                            !isDelivered &&
                            isCashOnDelivery &&
                            isUnpaid && (
                                <div className="hidden items-center justify-end gap-2 lg:flex">
                                    <Button className="bg-primary-50 text-sm text-primary-500">
                                        {t('order-change-payment-method')}
                                    </Button>
                                    <Button
                                        className="border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700"
                                        onClick={handleViewInvoice}
                                        disabled={!invoiceData}
                                    >
                                        {t('order-view-invoice')}
                                    </Button>
                                </div>
                            )}

                        {/* Bank Transfer Section (only if not delivered and not refunded) */}
                        {!isRefunded && !isDelivered && isBankTransfer && (
                            <div className="hidden items-center justify-end gap-2 lg:flex">
                                <Button
                                    className="bg-primary-50 text-sm text-primary-500"
                                    onClick={() =>
                                        setIsBankTransferModalOpen(true)
                                    }
                                    disabled={
                                        !orderData?.paymentDue?.remaining
                                            ?.paymentDue?.fixed?.value ||
                                        Number(
                                            orderData?.paymentDue?.remaining
                                                ?.paymentDue?.fixed?.value
                                        ) === 0
                                    }
                                >
                                    {t('order-send-receipt')}
                                </Button>
                                <Button
                                    className="border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700"
                                    onClick={handleViewInvoice}
                                    disabled={!invoiceData}
                                >
                                    {t('order-view-invoice')}
                                </Button>
                            </div>
                        )}

                        {/* Delivered or Refunded - Only show View Invoice button */}
                        {(isDelivered || isRefunded) && (
                            <div className="hidden items-center justify-end gap-2 lg:flex">
                                <Button
                                    className="border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700"
                                    onClick={handleViewInvoice}
                                    disabled={!invoiceData}
                                >
                                    {t('order-view-invoice')}
                                </Button>
                            </div>
                        )}
                    </div>

                    {isRefunded && orderData.refunds && (
                        <div className="w-full rounded-2xl bg-white p-4">
                            {/* Refund Details Section - Only show when payment status is REFUNDED */}
                            <RefundDetails refunds={orderData.refunds} />
                        </div>
                    )}

                    {/* Timeline Section */}
                    <TimelineSection
                        onSubmit={handleTimelineSubmit}
                        onFileUpload={handleFileUpload}
                        timelineEntry={DEFAULT_TIMELINE_ENTRY}
                    />

                    {/* Mobile Sticky Action Buttons */}
                    {!isRefunded && !isDelivered && (
                        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-grayscale-200 bg-white p-4 lg:hidden">
                            <div className="flex w-full gap-2">
                                <Button
                                    className="w-full border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700"
                                    onClick={handleViewInvoice}
                                    disabled={!invoiceData}
                                >
                                    {t('order-view-invoice')}
                                </Button>
                                {isBankTransfer && (
                                    <Button
                                        className="w-full bg-primary-50 text-sm text-primary-500"
                                        onClick={() =>
                                            setIsBankTransferModalOpen(true)
                                        }
                                        disabled={
                                            !orderData?.paymentDue?.remaining
                                                ?.paymentDue?.fixed?.value ||
                                            Number(
                                                orderData?.paymentDue?.remaining
                                                    ?.paymentDue?.fixed?.value
                                            ) === 0
                                        }
                                    >
                                        {t('order-send-receipt')}
                                    </Button>
                                )}
                                {isCashOnDelivery && isUnpaid && (
                                    <Button className="w-full bg-primary-50 text-sm text-primary-500">
                                        {t('order-change-payment-method')}
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Mobile Sticky Action Buttons - Delivered or Refunded - Only View Invoice */}
                    {(isDelivered || isRefunded) && (
                        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-grayscale-200 bg-white p-4 lg:hidden">
                            <div className="flex w-full gap-2">
                                <Button
                                    className="w-full border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700"
                                    onClick={handleViewInvoice}
                                    disabled={!invoiceData}
                                >
                                    {t('order-view-invoice')}
                                </Button>
                            </div>
                        </div>
                    )}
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
                        <DeliveryAddress
                            customerName={orderData.cart?.address?.name || ''}
                            address={
                                orderData.cart?.address?.postalAddress || ''
                            }
                            phone={orderData.cart?.address?.phone || ''}
                            email=""
                            onMapClick={handleMapClick}
                            addressData={orderData.cart?.address}
                        />
                    </div>
                </div>
            </div>

            {/* ==================== Modals ==================== */}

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
            />
        </GoogleProvider>
    )
}
