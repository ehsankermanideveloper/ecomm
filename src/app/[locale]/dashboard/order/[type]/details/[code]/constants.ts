// ============================================================================
// Order Details Constants
// ============================================================================

import { TimelineEntry } from './types'

// ============================================================================
// Button Styles
// ============================================================================

export const BUTTON_CLASSES = {
    SECONDARY:
        'border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700',
    PRIMARY_LIGHT: 'bg-primary-50 text-sm text-primary-500',
} as const

// ============================================================================
// Translation Keys
// ============================================================================

export const MENU_LABELS = {
    // WRITE_FEEDBACK: 'order-write-feedback', 
    VIEW_INVOICE: 'order-view-invoice',
    CANCEL_ORDER: 'order-cancel-order',
    SEND_RECEIPT: 'order-send-receipt',
    CHANGE_PAYMENT_METHOD: 'order-change-payment-method',
    ORDER_ERROR: 'order-error',
} as const

// ============================================================================
// Payment Methods
// ============================================================================

export const PAYMENT_METHODS = {
    BANK_TRANSFER: 'BANK_TRANSFER',
    CASH_ON_DELIVERY: 'COD',
} as const

// ============================================================================
// Mock Data (TODO: Replace with real API data)
// ============================================================================

export const DEFAULT_TIMELINE_ENTRY: TimelineEntry = {
    date: '8 ژانویه 2024، ساعت 9:48 بعد از ظهر',
    userName: 'مصطفی فرهادی',
    userAvatar: '/images/auth/mainAuth.svg',
    title: 'تکالیف ارسال شده',
    description:
        'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است،',
    images: ['/images/product/product-4.png', '/images/product/product-4.png'],
    attachments: [
        {
            name: 'الزامات طراحی فنی.pdf',
            size: '۲۰۰ کیلوبایت',
            progress: '۷۰٪ بارگذاری شد',
        },
    ],
}
