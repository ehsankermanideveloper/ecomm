'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { FormattedPrice, PaymentStatusEnum } from '@/queries/order/type'
import { zodResolver } from '@hookform/resolvers/zod'
import { BoxRemove } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useMemo } from 'react'
import { useForm, useFormContext } from 'react-hook-form'
import { cancelOrderSchema } from './schemas'

import BankAccountDetailsModal from './BankAccountDetailsModal'
import CancelOrderOTPModal from './CancelOrderOTPModal'
import {
    useCancelOrderFlow,
    type CancelOrderFormValues,
} from './useCancelOrderFlow'
import { useResetFormOnClose } from '@/hooks/useResetFormOnClose'

// ============================================================================
// Types
// ============================================================================

interface CancelOrderModalProps {
    orderCode: string
    createdAt: string
    paymentType?: string
    paymentStatus?: PaymentStatusEnum
    paymentMethod?: { name?: string }
    total?: FormattedPrice
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    onBankDetailsSubmit?: (bankDetails: {
        accountName: string
        accountNumber: string
        bankId: string
        accountHolderName?: string
        bankName?: string
        confirmAccountNumber?: string
        iban?: string
        swiftCode?: string
    }) => void
    onCancelSuccess?: () => void
}

// ============================================================================
// Main Component
// ============================================================================

function CancelOrderModalContent({
    orderCode,
    createdAt,
    paymentMethod,
    total,
    open,
    onClose,
    onOpenChange,
    onBankDetailsSubmit,
    onCancelSuccess,
    paymentType,
    paymentStatus,
}: CancelOrderModalProps) {
    const dir = useDir()
    const { isDesktop: responsiveIsDesktop } = useResponsive()
    const t = useTranslations()

    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    // Use the cancel order flow hook
    const {
        reasonsList,
        paymentMethodsList,
        optionsLoading,
        hasRefundMethods,
        isSubmitting,
        isVerifyingOTP,
        isResendingOTP,
        showBankDetailsModal,
        showOTPModal,
        otpTtl,
        otpKey,
        submitCancelOrder,
        submitBankDetails,
        verifyOTP,
        resendOTP,
        closeBankDetailsModal,
        closeOTPModal,
    } = useCancelOrderFlow({
        orderCode,
        paymentType,
        paymentStatus,
        open,
        onOpenChange,
        onBankDetailsSubmit,
        onCancelSuccess,
    })

    // Use form context from parent
    const form = useFormContext<CancelOrderFormValues>()
    const { control, handleSubmit, watch } = form

    // Reset form when modal closes
    useResetFormOnClose(
        form,
        {
            reason: '',
            additionalNotes: '',
            refundMethod: '',
        },
        open
    )

    return (
        <>
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={
                    isDesktop ? undefined : t('order-cancel-modal-title')
                }
                desktopWidth="max-w-[480px]"
                desktopHeight="max-h-[85vh]"
                contentClassName="flex flex-col h-full"
            >
                {({ handleClose }) => (
                    <form
                        onSubmit={handleSubmit(submitCancelOrder)}
                        className={cn(
                            'relative w-full z-0',
                            !isDesktop && 'flex h-full flex-col'
                        )}
                    >
                        {/* Desktop: Header with Icon */}
                        {isDesktop && (
                            <div className="mb-4 flex flex-col gap-3">
                                <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-error-50 bg-error-100 text-error-500">
                                    <BoxRemove size={24} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-lg font-semibold text-grayscale-950">
                                        {t('order-cancel-modal-title')}
                                    </p>
                                    <p className="text-sm text-grayscale-700">
                                        {t('order-cancel-modal-description')}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Content */}
                        <div
                            className={cn(
                                'flex flex-1 flex-col gap-4 overflow-y-auto',
                            )}
                        >
                            {/* Mobile: Title */}
                            {!isDesktop && (
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm text-grayscale-700">
                                        {t('order-cancel-modal-description')}
                                    </p>
                                </div>
                            )}

                            {/* Order Info */}
                            <div className="rounded-2xl border border-dashed border-grayscale-300 bg-grayscale-50 p-4">
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="flex items-center gap-1">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-order-id-label')}
                                        </Label>
                                        <p className="text-lg font-semibold text-primary-600 underline">
                                            #{orderCode}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-order-date-label')}
                                        </Label>
                                        <p
                                            className="text-sm font-semibold text-grayscale-950"
                                            dir="ltr"
                                        >
                                            <ShowDateAndTime
                                                date={createdAt}
                                                showDate
                                            />
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-payment-type-label')}
                                        </Label>
                                        <p className="text-sm font-semibold text-grayscale-950">
                                            {paymentMethod?.name || '-'}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-total-value-label')}
                                        </Label>
                                        <ShowPrice
                                            price={total}
                                            className="text-sm font-semibold text-grayscale-950"
                                        />
                                    </div>
                                    {/* {!isCOD && (
                                        <div className="flex items-start gap-2 text-grayscale-700">
                                            <span>
                                                <Danger size={18} />
                                            </span>
                                            <p className="text-xs">
                                                {t(
                                                    'order-cancel-refund-notice'
                                                )}
                                            </p>
                                        </div>
                                    )} */}
                                </div>
                            </div>

                            {/* Form */}
                            <div className="space-y-4 relative z-10">
                                {/* Reason Field */}
                                <FormField
                                    control={control}
                                    name="reason"
                                    render={({ field }) => (
                                        <FormItem className="space-y-1">
                                            <FormLabel className="text-sm text-grayscale-700">
                                                {t('order-cancel-reason-label')}
                                                <span className='text-error-600 ms-1 align-super'>*</span>
                                            </FormLabel>
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                dir={dir}
                                                disabled={optionsLoading}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="text-grayscale-950">
                                                        <SelectValue
                                                            placeholder={t(
                                                                'order-cancel-reason-placeholder'
                                                            )}
                                                        />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent className="text-grayscale-950">
                                                    {reasonsList
                                                        .sort(
                                                            (a, b) =>
                                                                a.order -
                                                                b.order
                                                        )
                                                        .map((r) => (
                                                            <SelectItem
                                                                key={r.id}
                                                                value={r.id}
                                                            >
                                                                {r.value}
                                                            </SelectItem>
                                                        ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Additional Notes */}
                                <FormField
                                    control={control}
                                    name="additionalNotes"
                                    render={({ field }) => (
                                        <FormItem className="space-y-1">
                                            <FormLabel className="text-sm text-grayscale-700">
                                                {t('order-cancel-notes-label')}
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    className="text-grayscale-950"
                                                    placeholder={t(
                                                        'order-cancel-notes-placeholder'
                                                    )}
                                                    {...field}
                                                    rows={4}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Refund Method - Only show if has refund methods */}
                                {hasRefundMethods && (
                                    <FormField
                                        control={control}
                                        name="refundMethod"
                                        render={({ field }) => (
                                            <FormItem className="space-y-1 relative">
                                                <FormLabel className="text-sm text-grayscale-700">
                                                    {t(
                                                        'order-cancel-refund-method-label'
                                                    )}
                                                <span className='text-error-600 ms-1 align-super'>*</span>

                                                </FormLabel>
                                                <Select
                                                    value={field.value}
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    dir={dir}
                                                    disabled={optionsLoading}
                                                >
                                                    <FormControl>
                                                        <SelectTrigger className="text-grayscale-950">
                                                            <SelectValue
                                                                placeholder={t(
                                                                    'order-cancel-refund-method-placeholder'
                                                                )}
                                                            />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent
                                                        className="text-grayscale-950 relative"
                                                        position="popper"
                                                        side={isDesktop ? 'bottom' : 'top'}
                                                        sideOffset={8}
                                                    >
                                                        {paymentMethodsList.map(
                                                            (pm) => (
                                                                <SelectItem
                                                                    key={pm.id}
                                                                    value={
                                                                        pm.id
                                                                    }
                                                                >
                                                                    {pm.title}
                                                                </SelectItem>
                                                            )
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div
                            className={cn(
                                'flex flex-col gap-2 py-4 z-1',
                                !isDesktop && 'border-t border-grayscale-100'
                            )}
                        >
                            <div
                                className={cn(
                                    'flex items-center gap-2',
                                    !isDesktop && 'w-full'
                                )}
                            >
                                <Button
                                    variant="outline"
                                    onClick={handleClose}
                                    type="button"
                                    className={cn(
                                        isDesktop ? 'flex-none px-6' : 'flex-1'
                                    )}
                                >
                                    {t('order-cancel-button-cancel')}
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={
                                        hasRefundMethods
                                            ? !watch('reason') ||
                                              !watch('refundMethod') ||
                                              isSubmitting
                                            : !watch('reason') ||
                                              isSubmitting
                                    }
                                    loading={isSubmitting}
                                    className={cn(
                                        isDesktop ? 'flex-none px-6' : 'flex-1',
                                        'bg-error-500 hover:bg-error-600',
                                        isSubmitting && 'opacity-70'
                                    )}
                                >
                                    {t('order-cancel-button-submit')}
                                </Button>
                            </div>
                        </div>
                    </form>
                )}
            </ResponsiveModal>

            {/* Bank Details Modal */}
            <BankAccountDetailsModal
                open={showBankDetailsModal}
                onClose={closeBankDetailsModal}
                onOpenChange={(open) => !open && closeBankDetailsModal()}
                onSubmit={submitBankDetails}
                orderCode={orderCode}
            />

            {/* OTP Modal */}
            <CancelOrderOTPModal
                open={showOTPModal}
                onClose={closeOTPModal}
                onOpenChange={(open) => !open && closeOTPModal()}
                onSubmit={verifyOTP}
                onResend={resendOTP}
                isLoading={isVerifyingOTP}
                isResending={isResendingOTP}
                ttl={otpTtl}
                otpKey={otpKey}
            />
        </>
    )
}

// ============================================================================
// Export
// ============================================================================

export default function CancelOrderModal(props: CancelOrderModalProps) {
    const form = useForm<CancelOrderFormValues>({
        resolver: zodResolver(cancelOrderSchema),
        defaultValues: {
            reason: '',
            additionalNotes: '',
            refundMethod: '',
        },
        mode: 'onChange',
    })

    return (
        <Form {...form}>
            <CancelOrderModalContent {...props} />
        </Form>
    )
}
