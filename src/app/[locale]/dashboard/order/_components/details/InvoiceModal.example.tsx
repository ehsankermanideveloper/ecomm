// Example usage of InvoiceModal component
// This file demonstrates how to integrate the InvoiceModal with sample data

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import InvoiceModal, { type InvoiceData } from '../shared/InvoiceModal'

// Sample invoice data - replace with your actual order data
const sampleInvoiceData: InvoiceData = {
    invoiceNumber: 'INV-2024-001234',
    status: 'paid',
    issueDate: '2024-01-15',
    dueDate: '2024-01-30',
    customerName: 'Mostafa Farhadi',
    customerAddress: '123 Main Street, Tehran, Iran',
    customerPhone: '+98 912 345 6789',
    items: [
        {
            description: 'Premium Wireless Headphones',
            subText: 'Color: Black | Warranty: 2 Years',
            quantity: 1,
            unitPrice: 149.99,
            amount: 149.99,
        },
        {
            description: 'USB-C Charging Cable',
            subText: 'Length: 2m | Fast Charging',
            quantity: 2,
            unitPrice: 19.99,
            amount: 39.98,
        },
        {
            description: 'Protective Case',
            subText: 'Material: Silicone | Color: Black',
            quantity: 1,
            unitPrice: 24.99,
            amount: 24.99,
        },
    ],
    total: 214.96,
    totalDue: 214.96,
    website: 'https://www.4sough.com',
    email: 'support@4sough.com',
    phone: '+98 21 1234 5678',
}

export function InvoiceModalExample() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="flex items-center justify-center p-8">
            <Button onClick={() => setIsOpen(true)}>View Sample Invoice</Button>

            <InvoiceModal
                open={isOpen}
                onClose={() => setIsOpen(false)}
                invoice={sampleInvoiceData}
            />
        </div>
    )
}

// Example: Integrating with PaymentInstructions component
// In your order details page, you would pass invoiceData as a prop:

/*
import PaymentInstructions from './PaymentInstructions'

// In your page component:
const invoiceData: InvoiceData = {
    // ... populate with actual order data
}

<PaymentInstructions
    bankDetails={{
        accountName: '4SOUGH Trading Co.',
        bankName: 'Bank Melli Iran',
        accountNumber: '1234-5678-9012',
        iban: 'IR123456789012345678901234',
        swiftCode: 'BMELIRTHXXX',
    }}
    invoiceData={invoiceData}
/>
*/
