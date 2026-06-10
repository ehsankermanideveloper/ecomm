// ============================================================================
// Order Details Types
// ============================================================================

import { FormattedPrice, PaymentStatusObject } from '@/queries/order/type'

// ============================================================================
// UI Types
// ============================================================================

/**
 * Status badge configuration
 */
export interface StatusBadge {
    text: string
    variant?: string
}

import type React from 'react'

/**
 * Menu item configuration for order actions
 */
export interface MenuItem {
    text: string
    onClick: () => void
    icon?: React.ComponentType<{ size?: number | string; className?: string }>
    disabled?: boolean
    className?: string
}

// ============================================================================
// Payment Types
// ============================================================================

/**
 * Payment history entry
 */
export interface PaymentHistoryEntry {
    date: string
    method: string
    amount: FormattedPrice
}

/**
 * Bank account details for bank transfer
 */
export interface BankDetails {
    accountName: string
    bankName: string
    accountNumber: string
    iban: string
    swiftCode: string
}

// ============================================================================
// Invoice Types
// ============================================================================

/**
 * Invoice item structure
 */
export interface InvoiceItem {
    description: string
    subText?: string
    quantity: number
    unitPrice: number
    amount: number
}

/**
 * Complete invoice data
 */
export interface InvoiceData {
    invoiceNumber: string
    status?: PaymentStatusObject
    issueDate: string
    dueDate: string
    customerName: string
    customerAddress: string
    customerPhone: string
    items: InvoiceItem[]
    total: number
    totalDue: number
    /** Intentionally empty until provided by API */
    referenceNumber: string
    /** e.g. cart invoice currency symbol from API */
    currencySymbol: string
}

// ============================================================================
// Timeline Types
// ============================================================================

/**
 * Timeline attachment
 */
export interface TimelineAttachment {
    name: string
    size: string
    progress: string
}

/**
 * Timeline entry data
 */
export interface TimelineEntry {
    date: string
    userName: string
    userAvatar: string
    title: string
    description: string
    images: string[]
    attachments: TimelineAttachment[]
}
