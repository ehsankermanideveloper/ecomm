'use client'
import { WalletCheck } from 'iconsax-react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { UploadImage } from '@/components/form'
import { CalendarLocale } from '@/components/form/datePicker/CalendarLocale'
import FaEnDatePicker from '@/components/form/datePicker/DariDatePicker'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useDir from '@/hooks/useDir'
import disableOnWheel from '@/lib/disableOnWheel'
import { cn } from '@/lib/utils'
import useAddReceipt from '@/queries/bankTransfer/useAddReceipt'
import useOrderCountry from '@/queries/bankTransfer/useOrderContary'
import useBankTransferRemaining from '@/queries/order/useBankTransferRemaining'
import useOrderList from '@/queries/order/useOrderCount'
import uploadFile from '@/queries/uploadFile/addFile'
import { useQueryClient } from '@tanstack/react-query'
import { addDays, format } from 'date-fns'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import BankPaymentModal from '../modal'

type Props = {
    orderDate?: string | undefined
    orderCode: string | undefined
    className?: string
    maxHeightForm?: string
    handleClose?: () => void
}
const BankPaymentConfirmation = memo(
    function BankPaymentConfirmation({
        orderDate,
        className,
        orderCode,
        maxHeightForm,
        handleClose,
    }: Props) {
        const { locale, type } = useParams()
        const dir = useDir()
        const t = useTranslations()
        const queryClient = useQueryClient()
        const [uploadedFileId, setUploadedFileId] = useState<
            string | undefined
        >()
        const [isUploading, setIsUploading] = useState(false)
        const [errorFile, setErrorFile] = useState<string | undefined>()
        const [isSubmit, setIsSubmit] = useState(false)
        const [referenceCode, setReferenceCode] = useState<string | undefined>()
        const [amount, setAmount] = useState<string | undefined>()
        const [date, setDate] = useState<string>()

        const { orderCounts } = useOrderList(type as string)

        const { data: countryData } = useOrderCountry(orderCode)

        const { mutateAsync, isPending } = useAddReceipt()

        const { data } = useBankTransferRemaining(orderCode ?? '')

        const paymentDue = data?.result?.remaining?.paymentDue?.fixed?.value

        const [isModal, setIsModal] = useState<boolean>(false)

        const FormSchema = useMemo(
            () =>
                z.object({
                    date: z.string({
                        required_error: t('date-payment-required'),
                    }),
                    bank: z.string({
                        required_error: t('name-bank-required'),
                    }),
                    code: z
                        .string({
                            required_error: t('transaction-code-required'),
                        })
                        .default(String(orderCode) ?? ''),
                    amount: z
                        .string({
                            required_error: t('amount-paid-required'),
                        })
                        .refine(
                            (val) => {
                                const remainingAmount = paymentDue ?? 0
                                return (
                                    Number(val) > 0 &&
                                    Number(val) <= Number(remainingAmount)
                                )
                            },
                            () => {
                                return {
                                    message: t('amount-paid-remaining', {
                                        paymentDue,
                                    }),
                                }
                            }
                        )
                        .refine(
                            (val) => {
                                return Number(val) > 0
                            },
                            () => {
                                return {
                                    message: t('amount-paid-greater'),
                                }
                            }
                        )
                        .default(String(paymentDue ?? '')),
                    description: z.string().optional(),
                }),
            [t, orderCode, paymentDue]
        )

        const form = useForm<z.infer<typeof FormSchema>>({
            resolver: zodResolver(FormSchema),
            shouldFocusError: false,
        })

        const { setValue, handleSubmit } = form

        const handleDateChange = useCallback(
            (e: string) => {
                setValue('date', e)
                setDate(e)
            },
            [setValue]
        )

        useEffect(() => {
            if (paymentDue) {
                setValue('amount', String(paymentDue))
            }
        }, [paymentDue])

        // Handle file selection - upload immediately
        const handleFileSelect = useCallback(
            async (file: File | null) => {
                if (!file) {
                    setUploadedFileId(undefined)
                    setIsSubmit(false)
                    return
                }

                setIsUploading(true)
                setErrorFile(undefined)

                try {
                    const fileFormData = new FormData()
                    fileFormData.append('file', file)
                    fileFormData.append('description', file.name)
                    fileFormData.append('isPublic', 'true')
                    fileFormData.append('storagePath', 'users')

                    const uploadResponse = await uploadFile(fileFormData)

                    if (uploadResponse?.result?.id) {
                        setUploadedFileId(uploadResponse.result.id)
                        setIsSubmit(true)
                        toast.success(t('upload-receipt') + ' uploaded')
                    } else {
                        setErrorFile('Upload failed')
                        toast.error('Upload failed')
                    }
                } catch (error) {
                    console.error('Upload error:', error)
                    setErrorFile('Upload failed')
                    toast.error('Upload failed')
                } finally {
                    setIsUploading(false)
                }
            },
            [t]
        )

        const onSubmit = useCallback(
            (data: z.infer<typeof FormSchema>) => {
                if (!uploadedFileId) {
                    setErrorFile(t('receipt-image-placeholder'))
                    return
                }

                setReferenceCode(data?.code)
                setAmount(data?.amount)

                mutateAsync(
                    {
                        description: data?.description,
                        orderCode: String(orderCode),
                        bankName: data?.bank,
                        price: Number(data?.amount),
                        transactionCode: data?.code,
                        transactionDate: new Date(data?.date).toISOString(),
                        documents: [
                            {
                                fileId: uploadedFileId,
                                description: data?.description ?? '',
                            },
                        ],
                    },
                    {
                        onSuccess: (res) => {
                            if (res?.success) {
                                orderCounts.refetch()
                                form.reset({
                                    date: undefined,
                                    bank: '',
                                    code: '',
                                    amount: '',
                                    description: '',
                                })
                                setUploadedFileId(undefined)
                                setIsSubmit(false)
                                toast.success(res?.snackbar?.message)
                                handleClose?.()
                                queryClient.refetchQueries({
                                    queryKey: [
                                        'bank-transfer-remaining',
                                        { orderCode },
                                    ],
                                })
                                setIsModal(true)
                            } else {
                                toast.warning(res?.snackbar?.message)
                            }
                        },
                    }
                )
            },
            [
                uploadedFileId,
                orderCode,
                t,
                mutateAsync,
                orderCounts,
                form,
                handleClose,
                queryClient,
            ]
        )

        const modalComponentProps = useMemo(
            () => ({ amount, referenceCode }),
            [amount, referenceCode]
        )

        return (
            <div
                className={cn(
                    'z-20 flex w-full flex-col items-start overflow-y-auto',
                    className
                )}
            >
                <div className="flex aspect-square w-12 flex-row items-center justify-center rounded-full bg-success-100">
                    <WalletCheck className="h-8 w-8 rounded-full bg-success-200 p-1 text-success-600" />
                </div>

                <p className="text-lg font-semibold text-base-black">
                    {t('bank-payment-confirmation')}
                </p>
                <input
                    style={{ opacity: '0%', width: 'full', height: '0px' }}
                    autoFocus
                />
                <Form {...form}>
                    <form className="relative w-full">
                        <div
                            className={cn(
                                'relative w-full space-y-6 overflow-y-auto',
                                maxHeightForm ? 'py-4' : ''
                            )}
                            style={{ maxHeight: maxHeightForm ?? 'auto' }}
                        >
                            <FormItem className="relative col-span-12 flex flex-col">
                                <FaEnDatePicker
                                    label={t('payment-transfer-date')}
                                    lang={
                                        (locale as keyof CalendarLocale) ??
                                        'fa-AF'
                                    }
                                    onChange={handleDateChange}
                                    value={date}
                                    maxDate={format(
                                        addDays(new Date(), 1),
                                        'yyyy-MM-dd'
                                    )}
                                />
                                <FormMessage />
                            </FormItem>

                            <FormField
                                control={form.control}
                                name="bank"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col gap-2">
                                        <FormLabel className="text-grayscale-800">
                                            {t('bank-name')}
                                        </FormLabel>
                                        <div>
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                dir={dir}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue
                                                        placeholder={t(
                                                            'bank-name'
                                                        )}
                                                    />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {countryData?.result?.map(
                                                        (item, index) => (
                                                            <SelectItem
                                                                key={`bank-${index}`}
                                                                value={
                                                                    item?.name
                                                                }
                                                            >
                                                                {item?.name}
                                                            </SelectItem>
                                                        )
                                                    )}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </div>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="code"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col gap-2">
                                        <FormLabel className="text-grayscale-800">
                                            {t('transaction-reference-no')}
                                        </FormLabel>
                                        <Input
                                            placeholder={t(
                                                'transaction-reference-no'
                                            )}
                                            className="focus-visible:ring-0"
                                            value={field.value}
                                            onChange={field.onChange}
                                        />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col gap-2">
                                        <FormLabel className="text-grayscale-800">
                                            {t('amount-paid')}
                                        </FormLabel>
                                        <div>
                                            <Input
                                                placeholder={t(
                                                    'amount-paid-placeholder'
                                                )}
                                                className="focus-visible:ring-0"
                                                value={field.value}
                                                onChange={field.onChange}
                                                type="number"
                                                onFocus={disableOnWheel}
                                            />
                                            <FormMessage />
                                        </div>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col gap-2">
                                        <FormLabel className="text-grayscale-800">
                                            {t('description')}
                                        </FormLabel>
                                        <div>
                                            <Input
                                                placeholder={t('description')}
                                                className="focus-visible:ring-0"
                                                value={field.value}
                                                onChange={field.onChange}
                                            />

                                            <FormMessage />
                                        </div>
                                    </FormItem>
                                )}
                            />

                            <div>
                                <UploadImage
                                    label={t('upload-receipt')}
                                    maxImages={1}
                                    filesID={() => {}}
                                    onFileSelect={handleFileSelect}
                                />
                                {errorFile && (
                                    <p className="-mt-1 text-sm text-error-500">
                                        {errorFile}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="sticky bottom-0 z-10 bg-white pt-6">
                            <Button
                                type="button"
                                onClick={handleSubmit(onSubmit)}
                                className="w-full rounded-xl"
                                disabled={!isSubmit || isUploading}
                            >
                                {isPending || isUploading ? (
                                    <div className="aspect-square w-5 animate-spin rounded-full border-b-2 border-t-2 border-white" />
                                ) : (
                                    t('submit')
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>

                <Modal2
                    modalName=""
                    component={BankPaymentModal}
                    componentProps={modalComponentProps}
                    trigger={''}
                    className="h-full max-h-[80vh] max-w-md"
                    open={isModal}
                />
            </div>
        )
    },
    (prevProps, nextProps) => {
        return (
            prevProps.orderDate === nextProps.orderDate &&
            prevProps.orderCode === nextProps.orderCode &&
            prevProps.className === nextProps.className &&
            prevProps.maxHeightForm === nextProps.maxHeightForm
        )
    }
)

export default BankPaymentConfirmation
