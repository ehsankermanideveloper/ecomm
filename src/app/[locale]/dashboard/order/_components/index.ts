// Main index file for order components
// Re-export all components from subdirectories for easy access

// Desktop components (for desktop layout)
export {
    OrderCard,
    OrderItemsCard,
    OrderCardHeaderActions,
    OrderCardHeaderStatus,
    DesktopOrdersPage,
    OrdersPageHeader,
} from './desktop'

// Mobile components (for mobile layout)
export {
    MobileOrderCardHeader,
    MobileOrderCardItems,
    MobileOrderDetailHeader,
    MobileOrderCard,
    MobileOrderHeader,
    MobileOrdersPage,
} from './mobile'

// Shared components (reusable across desktop and mobile)
export {
    BankTransferTable,
    BankTransferReceiptModal,
    type BankTransferFormData,
    WriteReviewModal,
    CardOrderReturned,
    CreateStripePaymentLink,
    DeliveryStatus,
    Distance,
    OrderDashboard,
    OrderDetailsList,
    OrderReceipt,
    OrderSearch,
    OrderStepper,
    type OrderStepperType,
    ShippingInfo,
    ShowFieldValue,
    SupportActions,
    TrackingHistory,
} from './shared'

// Detail components (for detailed order information)
export {
    BillingAddress,
    DeliveryAddress as DeliveryAddressDetails,
    OrderActions,
    OrderHeader as OrderDetailHeader,
    OrderItems,
    OrderStepperSection,
    OrderSummary,
    PaymentInstructions,
    TimelineSection,
} from './details'
