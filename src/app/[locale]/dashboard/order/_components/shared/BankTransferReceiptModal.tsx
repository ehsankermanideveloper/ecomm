'use client'

import { Button } from '@/components/ui/button'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { CardTick } from 'iconsax-react'
import useResponsive from '@/lib/useResponsive'
import { ReactNode, useState, useCallback, useMemo, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/form/input'
import SelectForm, { SelectItem } from '@/components/form/select'
import { TextArea } from '@/components/form/textArea'
import { DatePickerInput } from '@/components/form/datePicker'
import { UploadImage } from '@/components/form/uploadImage'
import type { FileType } from '@/components/form/uploadImage/type'
import { DateType } from '@/_types/date'
import { useTranslations } from 'next-intl'
import { BankTransferReceiptSuccessModal } from './BankTransferReceiptSuccessModal'
import { FormattedPrice } from '@/queries/types'
import useAvailableBanks from '@/queries/order/useAvailableBanks'
import useAddReceipt from '@/queries/bankTransfer/useAddReceipt'
import { toast } from 'react-toastify'
import { convertJalaliToGregorian } from '@/utils/convertJalaliToGregorian'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

/**
 * BankTransferReceiptModal - Modal for uploading bank transfer receipt
 *
 * Desktop (~lg):
 * - ~400px centered Dialog modal
 * - CardTick icon at top
 * - Title below icon
 * - Form fields for bank transfer details
 * - Buttons side by side (not full width)
 *
 * Mobile (<lg):
 * - Full-screen Drawer
 * - ArrowRight + Title header
 * - Form fields (scrollable)
 * - Buttons at bottom with divider
 */
interface BankTransferReceiptModalProps {
    orderCode: string
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    trigger?: ReactNode
    onSubmit?: (data: BankTransferFormData) => Promise<void>
    className?: string
    onSuccess?: () => void
    defaultAmount?: string // Default amount to pre-fill
    showSuccessModal?: boolean // Whether to show success modal after submission
}

export interface BankTransferFormData {
    transferDate: DateType | undefined
    bankName: string
    referenceNumber: string
    amount: string
    notes: string
    receiptFile: File | null
    uploadedFileId?: string
}

// Schema for form validation
const createBankTransferSchema = (
    t: ReturnType<typeof useTranslations<'bankTransferReceipt'>>
) =>
    z.object({
        transferDate: z.custom<DateType>(
            (val) => val !== undefined && val !== null,
            t('transferDateLabel') + ' required'
        ),
        bankName: z.string().min(1, t('bankNameLabel') + ' required'),
        referenceNumber: z
            .string()
            .min(1, t('referenceNumberLabel') + ' required'),
        amount: z.string().min(1, t('amountLabel') + ' required'),
        notes: z.string().optional(),
        receiptFile: z
            .union([z.instanceof(File), z.null()])
            .refine((val): val is File => val instanceof File, {
                message: t('uploadReceiptRequired'),
            }),
        uploadedFileId: z.string().min(1, t('uploadReceiptRequired')),
    })

type BankTransferFormValues = {
    transferDate: DateType | undefined
    bankName: string
    referenceNumber: string
    amount: string
    notes?: string
    receiptFile: File | null
    uploadedFileId?: string
}

// Inner component to avoid re-renders affecting the form
function BankTransferFormContent({
    isDesktop,
    watch,
    setValue,
    handleSubmit,
    handleClose,
    isSubmitting,
    t,
    banks,
    banksLoading,
    errors,
    onFileSelect,
}: {
    isDesktop: boolean
    watch: ReturnType<typeof useForm<BankTransferFormValues>>['watch']
    setValue: ReturnType<typeof useForm<BankTransferFormValues>>['setValue']
    handleSubmit: () => void
    handleClose: () => void
    isSubmitting: boolean
    t: ReturnType<typeof useTranslations<'bankTransferReceipt'>>
    banks: Array<{ id: string; name: string; logo?: string }>
    banksLoading: boolean
    errors: ReturnType<
        typeof useForm<BankTransferFormValues>
    >['formState']['errors']
    onFileSelect: (
        file: File | null,
        result?: { id: string; link: string }
    ) => void
}) {
    // State to delay DatePicker activation
    const [datePickerEnabled, setDatePickerEnabled] = useState(false)

    // Watch form values
    const transferDate = watch('transferDate')
    const bankName = watch('bankName')
    const referenceNumber = watch('referenceNumber')
    const amount = watch('amount')
    const notes = watch('notes')
    const receiptFile = watch('receiptFile')
    const uploadedFileId = watch('uploadedFileId')

    const canSubmit = useMemo(
        () =>
            transferDate != null &&
            String(bankName ?? '').trim().length > 0 &&
            String(referenceNumber ?? '').trim().length > 0 &&
            String(amount ?? '').trim().length > 0 &&
            receiptFile instanceof File &&
            String(uploadedFileId ?? '').trim().length > 0,
        [
            transferDate,
            bankName,
            referenceNumber,
            amount,
            receiptFile,
            uploadedFileId,
        ]
    )

    /** Stable ref: UploadImage runs useEffect([images, filesID]) — inline callbacks cause infinite loops */
    const handleUploadedImagesChange = useCallback(
        (images: FileType[]) => {
            if (images?.length > 0) {
                setValue('uploadedFileId', images[0].id)
            } else {
                setValue('uploadedFileId', undefined)
            }
        },
        [setValue]
    )

    useEffect(() => {
        // Enable DatePicker after a short delay when modal opens
        const timer = setTimeout(() => {
            setDatePickerEnabled(true)
        }, 100)
        return () => clearTimeout(timer)
    }, [])

    // Desktop header with icon (like Modal2)
    const desktopHeader = useMemo(
        () => (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-50">
                <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-success-100">
                    <CardTick size="20" className="text-success-600" />
                </div>
            </div>
        ),
        []
    )

    return (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {/* Desktop: Header with Icon */}
            {isDesktop && <div className="mb-4">{desktopHeader}</div>}

            {/* Content */}
            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {/* Title - Desktop: below header, Mobile: in drawer header */}
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">
                        {t('title')}
                    </h2>
                )}

                {/* Description */}
                <p className="text-sm text-grayscale-700">{t('description')}</p>

                {/* Form Fields */}
                <div className="mt-2 flex flex-col gap-4">
                    {/* Transfer Date */}
                    <div>
                        <DatePickerInput
                            label={t('transferDateLabel')}
                            value={transferDate}
                            onSelectDate={(date) =>
                                setValue('transferDate', date)
                            }
                            placeholder={t('transferDatePlaceholder')}
                            disabled={!datePickerEnabled}
                        />
                        {errors.transferDate && (
                            <p className="mt-1 text-xs text-error-500">
                                {errors.transferDate.message}
                            </p>
                        )}
                    </div>

                    {/* Bank Name - Dynamic from API */}
                    <div>
                        <SelectForm
                            label={t('bankNameLabel')}
                            placeholder={t('bankNamePlaceholder')}
                            value={bankName}
                            onValueChange={(value) =>
                                setValue('bankName', value)
                            }
                            disable={banksLoading || banks.length === 0}
                        >
                            {banks.map((bank) => (
                                <SelectItem key={bank.id} value={bank.id}>
                                    {bank.name}
                                </SelectItem>
                            ))}
                        </SelectForm>
                        {errors.bankName && (
                            <p className="mt-1 text-xs text-error-500">
                                {errors.bankName.message}
                            </p>
                        )}
                    </div>

                    {/* Reference Number */}
                    <div>
                        <Input
                            label={t('referenceNumberLabel')}
                            value={referenceNumber || ''}
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => setValue('referenceNumber', e.target.value)}
                            placeholder={t('referenceNumberPlaceholder')}
                        />
                        {errors.referenceNumber && (
                            <p className="mt-1 text-xs text-error-500">
                                {errors.referenceNumber.message}
                            </p>
                        )}
                    </div>

                    {/* Amount */}
                    <div>
                        <Input
                            label={t('amountLabel')}
                            value={amount || ''}
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => setValue('amount', e.target.value)}
                            placeholder={t('amountPlaceholder')}
                            type="text"
                            disabled
                        />
                        {errors.amount && (
                            <p className="mt-1 text-xs text-error-500">
                                {errors.amount.message}
                            </p>
                        )}
                    </div>

                    {/* Notes */}
                    <TextArea
                        label={t('notesLabel')}
                        value={notes || ''}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                            setValue('notes', e.target.value)
                        }
                        placeholder={t('notesPlaceholder')}
                        rows={3}
                    />

                    {/* Receipt File Upload */}
                    <UploadImage
                        label={t('uploadReceiptLabel')}
                        accept="image/*,.pdf"
                        maxImages={1}
                        filesID={handleUploadedImagesChange}
                        onFileSelect={onFileSelect}
                    />
                    {(errors.receiptFile || errors.uploadedFileId) && (
                        <p className="mt-1 text-xs text-error-500">
                            {errors.uploadedFileId?.message ||
                                errors.receiptFile?.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div
                className={cn(
                    'flex flex-col gap-2 pt-4',
                    !isDesktop && 'border-t border-grayscale-100 p-4'
                )}
            >
                <div className={cn('flex items-center gap-2')}>
                    <Button
                        variant="outline"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={handleSubmit}
                        loading={isSubmitting}
                        disabled={!canSubmit || isSubmitting}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('submit')}
                    </Button>
                </div>
            </div>
        </div>
    )
}

export function BankTransferReceiptModal({
    orderCode,
    open: openProp,
    onClose,
    onOpenChange,
    trigger,
    onSubmit,
    className,
    onSuccess,
    defaultAmount,
    showSuccessModal = true,
}: BankTransferReceiptModalProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations('bankTransferReceipt')

    // Track modal open state for conditional API fetching
    const [isModalOpen, setIsModalOpen] = useState(false)

    // Handle modal open/close to trigger API fetch
    const handleOpenChange = (open: boolean) => {
        setIsModalOpen(open)
        onOpenChange?.(open)
    }

    // API hooks - only fetch when modal is open
    const { data: banks = [], isLoading: banksLoading } = useAvailableBanks(
        orderCode,
        isModalOpen || !!openProp
    )
    const addReceiptMutation = useAddReceipt()

    // Form schema
    const schema = useMemo(() => createBankTransferSchema(t), [t])

    // React Hook Form
    const {
        watch,
        setValue,
        handleSubmit: rhfHandleSubmit,
        reset,
        formState: { errors },
    } = useForm<BankTransferFormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            transferDate: undefined,
            bankName: '',
            referenceNumber: '',
            amount: defaultAmount || '',
            notes: '',
            receiptFile: null,
            uploadedFileId: undefined,
        },
    })

    const [showSuccess, setShowSuccess] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submittedData, setSubmittedData] =
        useState<BankTransferFormData | null>(null)

    // Set default amount when modal opens or defaultAmount changes
    useEffect(() => {
        if (openProp && defaultAmount) {
            setValue('amount', defaultAmount)
        }
    }, [openProp, defaultAmount, setValue])

    // Reset form when modal closes
    useEffect(() => {
        if (!openProp) {
            reset({
                transferDate: undefined,
                bankName: '',
                referenceNumber: '',
                amount: defaultAmount || '',
                notes: '',
                receiptFile: null,
                uploadedFileId: undefined,
            })
            setShowSuccess(false)
            setSubmittedData(null)
        }
    }, [openProp, reset, defaultAmount])

    // Handle file selection - get file info from UploadImage component
    const handleFileSelect = useCallback(
        (file: File | null, result?: { id: string; link: string }) => {
            if (!file) {
                setValue('receiptFile', null)
                setValue('uploadedFileId', undefined)
                return
            }

            setValue('receiptFile', file)
            if (result?.id) {
                setValue('uploadedFileId', result.id)
            } else {
                setValue('uploadedFileId', undefined)
            }
        },
        [setValue]
    )

    const handleSubmit = useCallback(
        async (data: BankTransferFormValues) => {
            if (!data.transferDate) {
                toast.error(t('transferDateLabel') + ' required')
                return
            }

            // Convert Jalali date to Gregorian
            const gregorianDate = convertJalaliToGregorian(
                data.transferDate.year,
                data.transferDate.month,
                data.transferDate.day
            )

            // Convert to ISO 8601 format
            const transactionDate = `${gregorianDate}T00:00:00.000Z`

            // Find bank name from selected value
            const selectedBank = banks.find((b) => b.id === data.bankName)
            const bankName = selectedBank?.name || data.bankName

            // Store submitted data for success modal
            const formDataForSuccess: BankTransferFormData = {
                transferDate: data.transferDate,
                bankName: data.bankName,
                referenceNumber: data.referenceNumber,
                amount: data.amount,
                notes: data.notes || '',
                receiptFile: data.receiptFile,
                uploadedFileId: data.uploadedFileId,
            }
            setSubmittedData(formDataForSuccess)

            if (onSubmit) {
                // Use custom onSubmit if provided
                setIsSubmitting(true)
                try {
                    await onSubmit(formDataForSuccess)
                    setShowSuccess(true)
                } catch (error) {
                    console.error('Submit error:', error)
                } finally {
                    setIsSubmitting(false)
                }
            } else {
                // Use API mutation
                setIsSubmitting(true)
                try {
                    const fileId = data.uploadedFileId as string
                    const documents = [
                        {
                            fileId: fileId,
                            description: data.notes || '',
                        },
                    ]

                    const response = await addReceiptMutation.mutateAsync({
                        orderCode,
                        transactionCode: data.referenceNumber,
                        transactionDate,
                        bankName,
                        price: Number(data.amount),
                        description: data.notes || '',
                        documents,
                    })

                    // Only show success modal if API returns success
                    if (response?.success) {
                        toast.success(t('successMessage'))
                        if (showSuccessModal) {
                            setShowSuccess(true)
                        } else {
                            // Close modal if success modal is disabled
                            onClose?.()
                        }
                        onSuccess?.()
                    } else {
                        // Show error toast and keep modal open
                        const errorMessages = response?.error?.message
                        const errorMessage =
                            response?.snackbar?.message ||
                            (Array.isArray(errorMessages)
                                ? errorMessages.join(', ')
                                : errorMessages) ||
                            t('errorMessage')
                        toast.error(errorMessage)
                    }
                } catch (error) {
                    // Show error toast and keep modal open
                    toast.error(t('errorMessage'))
                } finally {
                    setIsSubmitting(false)
                }
            }
        },
        [
            banks,
            orderCode,
            onSubmit,
            addReceiptMutation,
            t,
            onSuccess,
            showSuccessModal,
            onClose,
        ]
    )

    const handleSuccessClose = useCallback(() => {
        setShowSuccess(false)
        onClose?.()
    }, [onClose])

    // Show success modal
    if (showSuccessModal && showSuccess && submittedData) {
        // Format the transfer date for display
        const formatDate = (date: DateType | undefined) => {
            if (!date) return ''
            const d = new Date(date.year, date.month - 1, date.day)
            const hours = d.getHours()
            const minutes = d.getMinutes()
            const amPM = hours < 12 ? 'am' : 'pm'
            const formattedHours = hours < 10 ? `0${hours}` : hours
            const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
            return (
                d.toLocaleDateString('fa-IR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                }) + ` - ${formattedHours}:${formattedMinutes} ${amPM}`
            )
        }

        const uploadDate = formatDate(submittedData.transferDate)

        // Convert amount string to FormattedPrice
        const amountPrice: FormattedPrice = {
            fixed: {
                value: submittedData.amount,
                currency: { name: '؋', symbol: '؋' },
            },
        }

        return (
            <BankTransferReceiptSuccessModal
                open={true}
                onClose={handleSuccessClose}
                referenceNumber={submittedData.referenceNumber}
                amount={amountPrice}
                uploadDate={uploadDate}
            />
        )
    }

    return (
        <ResponsiveModal
            open={openProp}
            onClose={onClose}
            onOpenChange={handleOpenChange}
            trigger={trigger}
            modalName={isDesktop ? undefined : t('title')}
            className={className}
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) => (
                <BankTransferFormContent
                    isDesktop={isDesktop}
                    watch={watch}
                    setValue={setValue}
                    handleSubmit={rhfHandleSubmit(handleSubmit)}
                    handleClose={handleClose}
                    isSubmitting={isSubmitting || addReceiptMutation.isPending}
                    t={t}
                    banks={banks}
                    banksLoading={banksLoading}
                    errors={errors}
                    onFileSelect={handleFileSelect}
                />
            )}
        </ResponsiveModal>
    )
}

export default BankTransferReceiptModal
