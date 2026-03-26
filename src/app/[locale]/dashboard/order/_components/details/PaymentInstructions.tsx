'use client'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'

interface PaymentInstructionsProps {
    bankDetails: {
        accountName: string
        bankName: string
        accountNumber: string
        iban: string
        swiftCode: string
    }
}

const PaymentInstructions = ({ bankDetails }: PaymentInstructionsProps) => {
    return (
        <>
            <div className="my-4 rounded-lg border-[1px] border-dotted border-grayscale-300 p-4">
                <Accordion
                    type="single"
                    collapsible
                    defaultValue="order-payment"
                >
                    <AccordionItem
                        value="order-payment"
                        className="border-none"
                    >
                        <AccordionTrigger className="no-underline hover:no-underline">
                            <div className="flex w-full items-center justify-between gap-3 text-nowrap">
                                <span className="text-lg font-semibold text-grayscale-950">
                                    دستورالعمل پرداخت بانکی
                                </span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4">
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    نام حساب
                                </span>
                                <span className="text-sm text-grayscale-700">
                                    {bankDetails.accountName}
                                </span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    نام بانک
                                </span>
                                <span className="text-sm text-grayscale-700">
                                    {bankDetails.bankName}
                                </span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    شماره حساب
                                </span>
                                <span className="text-sm text-grayscale-700">
                                    {bankDetails.accountNumber}
                                </span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    شماره حساب بانکی بین المللی
                                </span>
                                <span className="text-sm text-grayscale-700">
                                    {bankDetails.iban}
                                </span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    حواله سوئیفت
                                </span>
                                <span className="text-sm text-grayscale-700">
                                    {bankDetails.swiftCode}
                                </span>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </>
    )
}

export default PaymentInstructions
