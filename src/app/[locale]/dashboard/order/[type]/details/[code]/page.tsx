'use client'

import GoogleProvider from '@/appProviders/GoogleProvider'
import Loading from '@/components/loading/Loading'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { formatDateStandard } from '@/lib/utils'
import { formatDateSafe } from '@/utils/date'
import {
    MobileOrderDetailHeader,
    OrderActions,
    OrderDetailHeader,
    OrderItems,
    OrderStepperSection,
    OrderSummary,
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
import BankTransferReceiptModal from '../../../_components/shared/BankTransferReceiptModal'
import PaymentDetailsModal from '../../../_components/shared/PaymentDetailsModal'
import WriteReviewModal from '../../../_components/shared/WriteReviewModal'
import ChooseRefundPaymentMethodModal from '../../../_components/shared/reject-order/ChooseRefundPaymentMethodModal'
import {
    OrderDetailActionsDesktop,
    OrderDetailActionsMobile,
} from './_components/OrderDetailActions'
import { useOrderDetailsPage } from './_hooks/useOrderDetailsPage'
import { useTranslations } from 'next-intl'

export default function OrderDetailsPage() {
    const tBankReceipt = useTranslations('bankTransferReceipt')
    const { page, order, flags, menus, actions, modals } = useOrderDetailsPage()

    // Show loading state
    if (page.loading) {
        return <Loading />
    }

    // Show error state if no order data
    if (!order.data) {
        return (
            <div className="flex h-full items-center justify-center">
                <p className="text-grayscale-500">{page.t('order-error')}</p>
            </div>
        )
    }

    return (
        <GoogleProvider>
            {page.isRedirecting && <Loading />}
            <div className="grid flex-1 grid-cols-12 lg:gap-5">
                {/* Left Column - Main Order Details */}
                <div className="order-2 col-span-12 flex flex-col gap-5 lg:order-1 lg:col-span-8">
                    {/* Order Header and Status Section */}
                    <div className="w-full rounded-2xl bg-white p-4">
                        <MobileOrderDetailHeader
                            className="lg:hidden"
                            menuItems={menus.headerMenuItems}
                        />

                        <div className="flex flex-col">
                            <div className="order-2 lg:order-none">
                                <OrderDetailHeader
                                    orderId={order.data.orderCode || ''}
                                    statusBadges={order.statusBadges}
                                    isDelivered={flags.isDelivered}
                                    estimatedDelivery={
                                        order.data.cart?.scheduleDate
                                            ? formatDateStandard(
                                                  order.data.cart.scheduleDate,
                                                  page.locale
                                              )
                                            : ''
                                    }
                                    orderDate={formatDateStandard(
                                        order.data.createdAt,
                                        page.locale
                                    )}
                                />
                            </div>
                            <div className="order-1 lg:order-none">
                                <OrderStepperSection
                                    stepperData={order.stepperData}
                                    currentStep={order.stepperData?.currentStep}
                                />
                            </div>
                        </div>

                        <OrderItems
                            items={order.data.items ?? []}
                            orderStatusType={order.data.instanceStatusType}
                        />
                    </div>

                    {/* Mobile Delivery Address */}
                    <div className="w-full rounded-2xl bg-white p-4 lg:hidden">
                        <DeliveryAddress {...order.deliveryAddressProps} />
                    </div>

                    {/* Order Summary and Payment Section */}
                    <div className="w-full rounded-2xl bg-white p-4">
                        <OrderSummary
                            orderData={order.data}
                            paymentHistory={order.paymentHistory}
                            onPaymentDetailsClick={
                                actions.handlePaymentDetailsClick
                            }
                            isCOD={flags.isCashOnDelivery}
                            isDelivered={flags.isDelivered}
                        />

                        {/* Desktop action buttons */}
                        <OrderDetailActionsDesktop
                            showSendReceipt={
                                flags.isActiveOrder &&
                                (flags.canShowSendReceipt ||
                                    flags.canRetryOnlinePayment)
                            }
                            primaryActionLabel={
                                flags.canRetryOnlinePayment
                                    ? page.t('pay')
                                    : undefined
                            }
                            showChangePaymentMethod={
                                flags.isActiveOrder &&
                                flags.canChangePaymentMethod
                            }
                            showViewInvoice={flags.canShowViewInvoice}
                            showCreateTicket={flags.canShowCreateTicket}
                            onViewInvoice={actions.handleViewInvoice}
                            onOpenSendReceipt={
                                flags.canRetryOnlinePayment
                                    ? actions.openStripePaymentModal
                                    : actions.openBankTransferModal
                            }
                            onOpenChangePayment={actions.openChangePaymentModal}
                            onOpenCreateTicket={actions.handleOpenCreateTicket}
                        />
                    </div>

                    {flags.hasRefundData && (
                        <div className="w-full rounded-2xl bg-white p-4">
                            <RefundDetails
                                refunds={order.data.refunds!}
                                canChooseRefundPaymentMethod={
                                    order.data.canChooseRefundPaymentMethod ===
                                    true
                                }
                                invoiceCurrency={
                                    order.data.cart?.invoice?.currency
                                }
                                onChooseRefundMethod={
                                    actions.handleOpenChooseRefundMethod
                                }
                                onRefundDetailsClick={
                                    actions.openRefundPaymentDetails
                                }
                            />
                        </div>
                    )}

                    {/* Timeline Section */}
                    {/* <TimelineSection
                        onSubmit={actions.handleTimelineSubmit}
                        onFileUpload={actions.handleFileUpload}
                        timelineEntry={DEFAULT_TIMELINE_ENTRY}
                    /> */}

                    {/* Mobile sticky action buttons */}
                    <OrderDetailActionsMobile
                        showSendReceipt={
                            flags.isActiveOrder &&
                            (flags.canShowSendReceipt ||
                                flags.canRetryOnlinePayment)
                        }
                        primaryActionLabel={
                            flags.canRetryOnlinePayment
                                ? page.t('pay')
                                : undefined
                        }
                        showChangePaymentMethod={
                            flags.isActiveOrder && flags.canChangePaymentMethod
                        }
                        showViewInvoice={flags.canShowViewInvoice}
                        showCreateTicket={flags.canShowCreateTicket}
                        onViewInvoice={actions.handleViewInvoice}
                        onOpenSendReceipt={
                            flags.canRetryOnlinePayment
                                ? actions.openStripePaymentModal
                                : actions.openBankTransferModal
                        }
                        onOpenChangePayment={actions.openChangePaymentModal}
                        onOpenCreateTicket={actions.handleOpenCreateTicket}
                    />
                </div>

                {/* Right Column - Actions and Addresses */}
                <div className="order-1 col-span-12 flex h-fit flex-col gap-5 rounded-2xl bg-white p-3 lg:order-2 lg:col-span-4">
                    {/* Support and Actions - Desktop Only */}
                    <div className="hidden lg:block">
                        <OrderActions
                            onSupportClick={() =>
                                actions.handleMenuAction('support')
                            }
                            menuItems={menus.actionsMenuItems}
                        />
                    </div>

                    {/* Desktop Delivery Address */}
                    <div className="hidden lg:block">
                        <DeliveryAddress {...order.deliveryAddressProps} />
                    </div>
                </div>
            </div>

            {/* ==================== Modals ==================== */}

            <ChooseRefundPaymentMethodModal
                orderCode={order.data.orderCode || ''}
                open={modals.isChooseRefundMethodModalOpen}
                onOpenChange={modals.setIsChooseRefundMethodModalOpen}
                onClose={() => modals.setIsChooseRefundMethodModalOpen(false)}
            />

            {/* Write Review Modal */}
            <WriteReviewModal
                open={modals.isWriteReviewModalOpen}
                onClose={() => modals.setIsWriteReviewModalOpen(false)}
            />

            {/* Cancel Order Modal */}
            {order.data && (
                <CancelOrderModal
                    open={modals.isCancelOrderModalOpen}
                    onOpenChange={modals.setIsCancelOrderModalOpen}
                    orderCode={order.data.orderCode || ''}
                    createdAt={order.data.createdAt}
                    paymentMethod={order.data.paymentMethod}
                    paymentType={order.data.paymentType}
                    paymentStatus={order.data.paymentStatus}
                    total={order.data.cart?.invoice?.total}
                    onCancelSuccess={order.refetch}
                />
            )}

            {/* Invoice Modal */}
            {order.invoiceData && (
                <InvoiceModal
                    open={modals.isInvoiceModalOpen}
                    onClose={() => modals.setIsInvoiceModalOpen(false)}
                    invoice={order.invoiceData}
                />
            )}

            {/* Bank Transfer Receipt Modal */}
            <ResponsiveModal
                open={modals.isBankTransferModalOpen}
                onOpenChange={modals.setIsBankTransferModalOpen}
                onClose={() => modals.setIsBankTransferModalOpen(false)}
                modalName={tBankReceipt('title')}
                desktopWidth="max-w-lg"
                desktopHeight="max-h-[90vh]"
            >
                {({ handleClose }) => (
                    <BankTransferReceiptModal
                        orderCode={page.code}
                        onClose={() => {
                            order.refetch()
                            handleClose()
                        }}
                        defaultAmount={
                            order.data?.paymentDue?.remaining?.paymentDue?.fixed
                                ?.value
                                ? String(
                                      order.data.paymentDue.remaining.paymentDue
                                          .fixed.value
                                  )
                                : undefined
                        }
                    />
                )}
            </ResponsiveModal>

            {/* Payment Details Modal */}
            <PaymentDetailsModal
                open={modals.isPaymentDetailsModalOpen}
                onClose={() => modals.setIsPaymentDetailsModalOpen(false)}
                orderCode={order.data?.orderCode}
                variant={modals.paymentDetailsVariant}
            />

            <StripePaymentModal
                open={modals.isStripePaymentModalOpen}
                onOpenChange={modals.setIsStripePaymentModalOpen}
                orderCode={page.code}
                refetch={order.refetch}
                onPaymentSuccess={actions.handleStripePaymentSuccess}
            />

            {/* Change Payment Method Modal */}
            {order.data && (
                <ChangePaymentMethodModal
                    open={modals.isChangePaymentModalOpen}
                    onOpenChange={modals.setIsChangePaymentModalOpen}
                    orderCode={order.data.orderCode || ''}
                    orderDate={formatDateSafe(
                        order.data.createdAt,
                        page.locale
                    )}
                    currentPaymentMethodName={
                        order.data.paymentMethod?.name ||
                        order.data.paymentType ||
                        ''
                    }
                    currentPaymentType={order.data.paymentType}
                    totalPrice={order.data.cart?.invoice?.total}
                    remainingAmountPrice={
                        flags.isCashOnDelivery
                            ? order.data.cart?.invoice?.total
                            : order.data.paymentDue?.remaining?.paymentDue
                    }
                    onSubmit={actions.handleChangePaymentSubmit}
                />
            )}
        </GoogleProvider>
    )
}
