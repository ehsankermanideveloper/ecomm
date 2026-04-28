'use client'

import { formatDateStandard } from '@/lib/utils'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { showTicket } from '@/redux/ticket/ticketSlice'
import {
    canRetryStripePayment,
    isPaymentPendingTab,
} from '@/app/[locale]/dashboard/order/_utils/payment-state'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useChangePaymentSubmit } from './useChangePaymentSubmit'
import { MenuAction, useModals } from './useModals'
import {
    useFormatDate,
    useInvoice,
    useOrderData,
    useOrderMenuItems,
    useOrderStatus,
    usePaymentHistory,
    useStatusBadges,
} from './useOrderData'

export const useOrderDetailsPage = () => {
    const t = useTranslations()
    const dispatch = useDispatch()
    const params = useParams()
    const router = useRouter()

    const code = params.code as string
    const locale = (params.locale as string) || 'fa-AF'

    const [isStripePaymentModalOpen, setIsStripePaymentModalOpen] =
        useState(false)
    const [isChooseRefundMethodModalOpen, setIsChooseRefundMethodModalOpen] =
        useState(false)

    const { loading, orderData, refetch } = useOrderData(code)

    const { formatDate } = useFormatDate()
    const statusBadges = useStatusBadges(orderData)
    const paymentHistory = usePaymentHistory(orderData, formatDate)
    const invoiceData = useInvoice(orderData, formatDate)

    const { stepperData, isBankTransfer, isCashOnDelivery } =
        useOrderStatus(orderData)

    const isDelivered = orderData?.instanceStatusType === 6
    const isRefunded =
        orderData?.statuses?.paymentStatusObject?.value === 'REFUNDED'
    const isActiveOrder = !isRefunded && !isDelivered

    const canChangePaymentMethod = orderData?.canChangePaymentMethod === true
    const canRetryOnlinePayment = canRetryStripePayment(orderData, {
        requireActiveOrder: true,
        isActiveOrder,
    })

    const canShowSendReceipt =
        isPaymentPendingTab(orderData) &&
        isBankTransfer &&
        isActiveOrder &&
        !!orderData?.paymentDue?.remaining?.paymentDue?.fixed?.value &&
        Number(orderData?.paymentDue?.remaining?.paymentDue?.fixed?.value) !== 0
    const canShowViewInvoice = !!invoiceData
    const canShowCreateTicket = !!orderData?.orderCode

    const handleOpenCreateTicket = useCallback(() => {
        if (!orderData?.orderCode) return

        dispatch(
            showTicket({
                refId: orderData.id,
                refType: TicketTypeEnum.ORDER,
                refSubject: "",
                title:"",
            })
        )
    }, [dispatch, orderData?.orderCode, t])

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
    } = useModals(invoiceData, handleOpenCreateTicket)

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

    const handleTypedMenuAction = useCallback(
        (action: string) => handleMenuAction(action as MenuAction),
        [handleMenuAction]
    )

    const headerMenuItems = useOrderMenuItems(
        handleTypedMenuAction,
        true,
        orderData
    )
    const actionsMenuItems = useOrderMenuItems(
        handleTypedMenuAction,
        false,
        orderData
    )

    const handleMapClick = useCallback(() => {}, [])
    const handleTimelineSubmit = useCallback(
        (_title: string, _description: string) => {},
        []
    )
    const handleFileUpload = useCallback(() => {}, [])

    const handlePaymentDetailsClick = useCallback(() => {
        openPaymentDetailsModal('payment')
    }, [openPaymentDetailsModal])

    const handleOpenChooseRefundMethod = useCallback(() => {
        setIsChooseRefundMethodModalOpen(true)
    }, [])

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

    const hasRefundData =
        !isCashOnDelivery &&
        !!orderData?.refunds &&
        Object.keys(orderData.refunds as Record<string, unknown>).length > 0
    const hasChosenRefundMethod = Boolean(
        String(orderData?.refunds?.method ?? '').trim()
    )
    const canTrackRefund =
        hasRefundData &&
        hasChosenRefundMethod &&
        orderData?.canChooseRefundPaymentMethod !== true

    const handleStripePaymentSuccess = useCallback(() => {
        setIsStripePaymentModalOpen(false)
        router.push(`/${locale}/checkout/paymentMethodConfirmed/${code}?method=STRIPE`)
    }, [code, locale, router])

    return {
        page: {
            t,
            code,
            locale,
            loading,
            isRedirecting,
        },
        order: {
            data: orderData,
            refetch,
            stepperData,
            statusBadges,
            paymentHistory,
            invoiceData,
            deliveryAddressProps,
        },
        flags: {
            isCashOnDelivery,
            isDelivered,
            isActiveOrder,
            hasRefundData,
            canChangePaymentMethod,
            canShowSendReceipt,
            canRetryOnlinePayment,
            canShowViewInvoice,
            canShowCreateTicket: canTrackRefund,
        },
        menus: {
            headerMenuItems,
            actionsMenuItems,
        },
        actions: {
            handleTimelineSubmit,
            handleFileUpload,
            handlePaymentDetailsClick,
            handleOpenChooseRefundMethod,
            handleOpenCreateTicket,
            handleViewInvoice,
            handleMenuAction: handleMenuAction as (action: MenuAction) => void,
            handleChangePaymentSubmit,
            handleStripePaymentSuccess,
            openRefundPaymentDetails: () => openPaymentDetailsModal('refund'),
            openBankTransferModal: () => setIsBankTransferModalOpen(true),
            openStripePaymentModal: () => setIsStripePaymentModalOpen(true),
            openChangePaymentModal: () => setIsChangePaymentModalOpen(true),
        },
        modals: {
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
            isChangePaymentModalOpen,
            setIsChangePaymentModalOpen,
            isStripePaymentModalOpen,
            setIsStripePaymentModalOpen,
            isChooseRefundMethodModalOpen,
            setIsChooseRefundMethodModalOpen,
        },
    }
}
