// Order detail components for displaying detailed order information
export { default as OrderHeader } from './OrderHeader'
export { default as OrderStepperSection } from './OrderStepperSection'
export { default as OrderItems } from './OrderItems'
export { default as OrderSummary } from './OrderSummary'
export { default as RefundDetails } from './RefundDetails'
export { default as PaymentInstructions } from './PaymentInstructions'
export { default as TimelineSection } from './TimelineSection'
export { default as DeliveryAddress } from './DeliveryAddress'
export { default as BillingAddress } from './BillingAddress'
export { default as OrderActions } from './OrderActions'
export { default as InvoiceModal } from '../shared/InvoiceModal'
export type { InvoiceData, InvoiceItem } from '../shared/InvoiceModal'

// Export cardOrderContext from details component
// Note: cardOrderContext is not available in the new structure
// It was part of the old details component that needs to be recreated

// Export types if available
// Note: Types will be exported once they are properly defined in the component files
// export type { OrderHeaderProps } from './OrderHeader'
// export type { OrderStepperSectionProps } from './OrderStepperSection'
// export type { OrderItemsProps } from './OrderItems'
// export type { OrderSummaryProps } from './OrderSummary'
// export type { PaymentInstructionsProps } from './PaymentInstructions'
// export type { TimelineSectionProps } from './TimelineSection'
// export type { DeliveryAddressProps } from './DeliveryAddress'
// export type { BillingAddressProps } from './BillingAddress'
// export type { OrderActionsProps } from './OrderActions'
