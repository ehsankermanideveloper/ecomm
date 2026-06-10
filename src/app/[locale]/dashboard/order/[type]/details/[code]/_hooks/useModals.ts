// ============================================================================
// Hook for managing modals state
// ============================================================================

import { useState, useCallback } from 'react'
import type { PaymentDetailsModalVariant } from '../../../../_components/shared/PaymentDetailsModal'
import { InvoiceData } from '../types'
import {
    I24Support,
    LikeDislike,
    ReceiptText,
    CloseCircle,
} from 'iconsax-react'

export type MenuAction = 'support' | 'feedback' | 'invoice' | 'cancel'

/**
 * Icons for menu actions
 */
export const ACTION_ICONS = {
    support: I24Support,
    feedback: LikeDislike,
    invoice: ReceiptText,
    cancel: CloseCircle,
} as const

/**
 * Hook for managing modals state and actions in order details page
 */
export const useModals = (
    invoiceData?: InvoiceData | undefined,
    onSupportClick?: () => void
) => {
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false)
    const [isBankTransferModalOpen, setIsBankTransferModalOpen] =
        useState(false)
    const [isWriteReviewModalOpen, setIsWriteReviewModalOpen] = useState(false)
    const [isCancelOrderModalOpen, setIsCancelOrderModalOpen] = useState(false)
    const [isPaymentDetailsModalOpen, setIsPaymentDetailsModalOpenInternal] =
        useState(false)
    const [paymentDetailsVariant, setPaymentDetailsVariant] =
        useState<PaymentDetailsModalVariant>('payment')

    const setIsPaymentDetailsModalOpen = useCallback((next: boolean) => {
        setIsPaymentDetailsModalOpenInternal(next)
        if (!next) {
            setPaymentDetailsVariant('payment')
        }
    }, [])

    const openPaymentDetailsModal = useCallback(
        (variant: PaymentDetailsModalVariant = 'payment') => {
            setPaymentDetailsVariant(variant)
            setIsPaymentDetailsModalOpenInternal(true)
        },
        []
    )
    const [isChangePaymentModalOpen, setIsChangePaymentModalOpen] =
        useState(false)

    const handleSupportClick = useCallback(() => {
        onSupportClick?.()
    }, [onSupportClick])

    const handleMenuAction = useCallback(
        (action: MenuAction) => {
            switch (action) {
                case 'support':
                    handleSupportClick()
                    break
                case 'feedback':
                    setIsWriteReviewModalOpen(true)
                    break
                case 'invoice':
                    setIsInvoiceModalOpen(true)
                    break
                case 'cancel':
                    setIsCancelOrderModalOpen(true)
                    break
                default:
                    break
            }
        },
        [handleSupportClick]
    )

    const handleViewInvoice = useCallback(() => {
        if (invoiceData) {
            setIsInvoiceModalOpen(true)
        }
    }, [invoiceData])

    return {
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
        handleSupportClick,
        handleMenuAction,
        handleViewInvoice,
    }
}
