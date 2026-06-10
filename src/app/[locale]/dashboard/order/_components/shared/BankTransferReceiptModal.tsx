'use client'

import type { DateType } from '@/_types/date'
import { DatePickerInput } from '@/components/form/datePicker'
import { Input } from '@/components/form/input'
import SelectForm, { SelectItem } from '@/components/form/select'
import { TextArea } from '@/components/form/textArea'
import { UploadImage } from '@/components/form/uploadImage'
import type { FileType } from '@/components/form/uploadImage/type'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import useAddReceipt from '@/queries/bankTransfer/useAddReceipt'
import useAvailableBanks from '@/queries/order/useAvailableBanks'
import { convertJalaliToGregorian } from '@/utils/convertJalaliToGregorian'
import { zodResolver } from '@hookform/resolvers/zod'
import { CardTick } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import {
    useCallback,
    useEffect,
    useMemo,
    useState,
    type FormEventHandler,
} from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'
import BankTransferReceiptSuccessModal from './BankTransferReceiptSuccessModal'

/* ------------------ Types ------------------ */

export interface BankTransferFormData {
    transferDate: DateType | undefined
    bankName: string
    referenceNumber: string
    amount: string
    notes: string
    receiptFile: File | null
    uploadedFileId?: string
}

export interface BankTransferFormValues {
    transferDate: DateType | undefined
    bankName: string
    referenceNumber: string
    amount: string
    notes?: string
    receiptFile: File | null
    uploadedFileId?: string
}

interface BankTransferReceiptModalProps {
    orderCode: string
    onClose?: () => void
    onSuccess?: () => void
    defaultAmount?: string
}

/* ------------------ Schema ------------------ */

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

function buildEmptyFormValues(
    defaultAmount: string | undefined
): BankTransferFormValues {
    return {
        transferDate: undefined,
        bankName: '',
        referenceNumber: '',
        amount: defaultAmount || '',
        notes: '',
        receiptFile: null,
        uploadedFileId: undefined,
    }
}

/* ------------------ Inner Form Component ------------------ */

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
    isValid,
    onFileSelect,
}: {
    isDesktop: boolean
    watch: ReturnType<typeof useForm<BankTransferFormValues>>['watch']
    setValue: ReturnType<typeof useForm<BankTransferFormValues>>['setValue']
    handleSubmit: FormEventHandler<HTMLFormElement>
    handleClose: () => void
    isSubmitting: boolean
    t: ReturnType<typeof useTranslations<'bankTransferReceipt'>>
    banks: Array<{ id: string; name: string; logo?: string }>
    banksLoading: boolean
    errors: ReturnType<
        typeof useForm<BankTransferFormValues>
    >['formState']['errors']
    isValid: boolean
    onFileSelect: (
        file: File | null,
        result?: { id: string; link: string }
    ) => void
}) {
    const [datePickerEnabled, setDatePickerEnabled] = useState(false)

    const transferDate = watch('transferDate')
    const bankName = watch('bankName')
    const referenceNumber = watch('referenceNumber')
    const amount = watch('amount')
    const notes = watch('notes')

    const handleUploadedImagesChange = useCallback(
        (images: FileType[]) => {
            if (images?.length > 0) {
                setValue('uploadedFileId', images[0].id, {
                    shouldValidate: true,
                })
            } else {
                setValue('uploadedFileId', undefined, { shouldValidate: true })
            }
        },
        [setValue]
    )

    const handleDateChange = useCallback(
        (date: DateType) => {
            setValue('transferDate', date, { shouldValidate: true })
        },
        [setValue]
    )

    const handleBankChange = useCallback(
        (value: string) => {
            setValue('bankName', value, { shouldValidate: true })
        },
        [setValue]
    )

    const handleReferenceChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setValue('referenceNumber', e.target.value, {
                shouldValidate: true,
            })
        },
        [setValue]
    )

    useEffect(() => {
        const timer = setTimeout(() => setDatePickerEnabled(true), 100)
        return () => clearTimeout(timer)
    }, [])

    const desktopHeaderIcon = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-50">
            <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-success-100">
                <CardTick size="20" className="text-success-600" />
            </div>
        </div>
    )

    return (
        <form
            className={cn(
                'relative w-full h-full',
                !isDesktop && 'flex h-full flex-col '
            )}
            onSubmit={handleSubmit}
            noValidate
        >
            {isDesktop && <div className="mb-4">{desktopHeaderIcon}</div>}

            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">
                        {t('title')}
                    </h2>
                )}

                <p className="text-sm text-grayscale-700">{t('description')}</p>

                <div className="mt-2 flex flex-col gap-4">
                    {/* Transfer Date */}
                    <div>
                        <DatePickerInput
                            label={t('transferDateLabel')}
                            value={transferDate}
                            onSelectDate={handleDateChange}
                            placeholder={t('transferDatePlaceholder')}
                            disabled={!datePickerEnabled}
                        />
                        {errors.transferDate && (
                            <p className="mt-1 text-xs text-error-500">
                                {errors.transferDate.message}
                            </p>
                        )}
                    </div>

                    {/* Bank Name */}
                    <div>
                        <SelectForm
                            label={t('bankNameLabel')}
                            placeholder={t('bankNamePlaceholder')}
                            value={bankName}
                            onValueChange={handleBankChange}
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
                            onChange={handleReferenceChange}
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
                            onChange={(e) =>
                                setValue('amount', e.target.value, {
                                    shouldValidate: true,
                                })
                            }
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
                        onChange={(e) =>
                            setValue('notes', e.target.value, {
                                shouldValidate: true,
                            })
                        }
                        placeholder={t('notesPlaceholder')}
                        rows={3}
                    />

                    <div>
                        <UploadImage
                            label={t('uploadReceiptLabel')}
                            accept="image/*,.pdf"
                            maxImages={1}
                            filesID={handleUploadedImagesChange}
                            onFileSelect={onFileSelect}
                        />
                        {errors.receiptFile && (
                            <p className="mt-1 text-xs text-error-500">
                                {errors.receiptFile?.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div
                className={cn(
                    'flex flex-col gap-2 pt-4',
                    !isDesktop && 'border-t border-grayscale-100 p-4'
                )}
            >
                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        type="submit"
                        variant="secondary"
                        loading={isSubmitting}
                        disabled={!isValid || isSubmitting}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('submit')}
                    </Button>
                </div>
            </div>
        </form>
    )
}

/* ------------------ Main Modal ------------------ */

export function BankTransferReceiptModal({
    orderCode,
    onClose = () => {},
    onSuccess,
    defaultAmount,
}: BankTransferReceiptModalProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations('bankTransferReceipt')

    const { data: banks = [], isLoading: banksLoading } =
        useAvailableBanks(orderCode)

    const addReceiptMutation = useAddReceipt()

    const schema = useMemo(() => createBankTransferSchema(t), [t])

    const defaultFormValues = useMemo(
        () => buildEmptyFormValues(defaultAmount),
        [defaultAmount]
    )

    const {
        watch,
        setValue,
        handleSubmit: rhfHandleSubmit,
        formState: { errors, isValid },
    } = useForm<BankTransferFormValues>({
        resolver: zodResolver(schema),
        mode: 'onChange',
        defaultValues: defaultFormValues,
    })

    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (!defaultAmount) return

        setValue('amount', defaultAmount, { shouldValidate: true })
    }, [defaultAmount, setValue])

    const handleFileSelect = useCallback(
        (file: File | null, result?: { id: string; link: string }) => {
            if (!file) {
                setValue('receiptFile', null, { shouldValidate: true })
                setValue('uploadedFileId', undefined, { shouldValidate: true })
                return
            }
            setValue('receiptFile', file, { shouldValidate: true })
            setValue('uploadedFileId', result?.id, { shouldValidate: true })
        },
        [setValue]
    )

    const onSubmitValid = useCallback(
        async (data: BankTransferFormValues) => {
            if (!data.transferDate) {
                toast.error(t('transferDateLabel') + ' required')
                return
            }

            const gregorianDate = convertJalaliToGregorian(
                data.transferDate.year,
                data.transferDate.month,
                data.transferDate.day
            )
            const transactionDate = `${gregorianDate}T00:00:00.000Z`

            const selectedBank = banks.find((b) => b.id === data.bankName)
            const bankName = selectedBank?.name || data.bankName

            setIsSubmitting(true)
            try {
                const fileId = data.uploadedFileId as string
                const documents = [
                    {
                        fileId,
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

                if (response?.success) {
                    toast.success(t('successMessage'))
                    onSuccess?.()
                } else {
                    const errorMessages = response?.error?.message
                    const errorMessage =
                        response?.snackbar?.message ||
                        (Array.isArray(errorMessages)
                            ? errorMessages.join(', ')
                            : errorMessages) ||
                        t('errorMessage')
                    toast.error(errorMessage)
                }
            } catch {
                toast.error(t('errorMessage'))
            } finally {
                setIsSubmitting(false)
            }
        },
        [t, banks, orderCode, addReceiptMutation, onSuccess]
    )

    if (addReceiptMutation?.data?.success)
        return (
            <BankTransferReceiptSuccessModal
                onClose={() => {
                    onClose()
                }}
                referenceNumber={
                    addReceiptMutation?.data?.result?.bankTransfer
                        ?.transactionCode
                }
                amount={
                    addReceiptMutation?.data?.result?.bankTransfer
                        ?.formattedPrice
                }
                uploadDate={
                    addReceiptMutation?.data?.result?.bankTransfer?.createdAt
                }
            />
        )

    return (
        <BankTransferFormContent
            isDesktop={isDesktop}
            handleClose={onClose}
            watch={watch}
            setValue={setValue}
            handleSubmit={rhfHandleSubmit(onSubmitValid)}
            isSubmitting={isSubmitting || addReceiptMutation.isPending}
            t={t}
            banks={banks}
            banksLoading={banksLoading}
            errors={errors}
            isValid={isValid}
            onFileSelect={handleFileSelect}
        />
    )
}

export default BankTransferReceiptModal
