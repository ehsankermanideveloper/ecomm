'use client'
import { WalletCheck } from 'iconsax-react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import CustomCalendar from '@/components/customCalendar'
import { UploadImage } from '@/components/form'
import { FileType } from '@/components/form/uploadImage/type'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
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
import { useQueryClient } from '@tanstack/react-query'
import { CalendarIcon } from 'lucide-react'
import moment from 'moment-jalaali'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useOnClickOutside } from 'usehooks-ts'
import BankPaymentModal from '../modal'

type Props = {
    orderDate: string | undefined
    orderCode: string | undefined
    className?: string
    maxHeightForm?: string
    handleClose?: () => void
}
export default function BankPaymentConfirmation({
    orderDate,
    className,
    orderCode,
    maxHeightForm,
    handleClose,
}: Props) {
    const { locale } = useParams()
    const dir = useDir()
    const t = useTranslations()
    const queryClient = useQueryClient()
    const [filesID, setFilesID] = useState<FileType[]>([])
    const [errorFile, setErrorFile] = useState<string | undefined>()
    const [isSubmit, setIsSubmit] = useState(false)
    const [referenceCode, setReferenceCode] = useState<string | undefined>()
    const [amount, setAmount] = useState<string | undefined>()
    const [date, setDate] = useState<string | undefined>()
    const [openCalendar, setOpenCalendar] = useState<boolean>(false)

    const refCalendar = useRef<HTMLDivElement>(null)

    useOnClickOutside(refCalendar, () => {
        setOpenCalendar(false)
    })

    const { data: countryData } = useOrderCountry(orderCode)

    const { mutateAsync, isPending } = useAddReceipt()

    const { data } = useBankTransferRemaining(orderCode ?? '')

    const remaining = data?.result?.remaining?.pending?.fixed?.value

    const [isModal, setIsModal] = useState<boolean>(false)

    const FormSchema = z.object({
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
                    const remainingAmount =
                        data?.result?.remaining?.pending?.fixed?.value ?? 0
                    return (
                        Number(val) > 0 &&
                        Number(val) <= Number(remainingAmount)
                    )
                },
                () => {
                    return {
                        message: t('amount-paid-remaining', { remaining }),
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
            .default(
                String(data?.result?.remaining?.pending?.fixed?.value ?? '')
            ),
        description: z.string().optional(),
    })

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
    })

    const { setValue } = form

    useEffect(() => {
        if (data?.result?.remaining?.pending?.fixed?.value) {
            setValue(
                'amount',
                String(data?.result?.remaining?.pending?.fixed?.value)
            )
        }
    }, [data?.result?.remaining?.pending?.fixed?.value])

    useEffect(() => {
        setOpenCalendar(false)
        if (date) setValue('date', date)
    }, [date])

    function onSubmit(data: z.infer<typeof FormSchema>) {
        if (!filesID?.[0]?.id) {
            setErrorFile(t('receipt-image-placeholder'))
            return
        }

        setReferenceCode(data?.code)
        setAmount(data?.amount)

        mutateAsync(
            {
                orderCode: String(orderCode),
                bankName: data?.bank,
                price: Number(data?.amount),
                transactionCode: data?.code,
                transactionDate: new Date(data?.date).toISOString(),
                documents: [
                    {
                        fileId: filesID?.[0]?.id,
                        description: data?.description ?? '',
                    },
                ],
            },
            {
                onSuccess: (res) => {
                    if (res?.success) {
                        form.reset({
                            date: undefined,
                            bank: '',
                            code: '',
                            amount: '',
                            description: '',
                        })
                        setFilesID([])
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
    }

    useEffect(() => {
        if (filesID?.[0]?.id) {
            setErrorFile(undefined)
            setIsSubmit(true)
        }
    }, [filesID])

    const isJalaali = locale === 'fa-AF' || locale === 'ps'

    return (
        <div
            className={cn(
                'flex w-full flex-col items-start overflow-y-auto',
                className
            )}
        >
            <div className="flex aspect-square w-12 flex-row items-center justify-center rounded-full bg-success-100">
                <WalletCheck className="h-8 w-8 rounded-full bg-success-200 p-1 text-success-600" />
            </div>

            <p className="text-lg font-semibold text-base-black">
                {t('bank-payment-confirmation')}
            </p>

            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="relative w-full"
                >
                    <div
                        className={cn(
                            'relative w-full space-y-6 overflow-y-auto',
                            maxHeightForm ? 'py-4' : ''
                        )}
                        style={{ maxHeight: maxHeightForm ?? 'auto' }}
                    >
                        <FormItem className="relative col-span-12 flex flex-col">
                            <FormLabel className="text-grayscale-800">
                                {t('payment-transfer-date')}
                            </FormLabel>
                            <FormControl>
                                <Button
                                    type="button"
                                    onClick={() => setOpenCalendar(true)}
                                    variant={'outline'}
                                    className={cn(
                                        'w-full pl-3 text-left font-normal',
                                        !date && 'text-muted-foreground'
                                    )}
                                >
                                    {date ? (
                                        isJalaali ? (
                                            moment(date).format('jYYYY/jMM/jDD')
                                        ) : (
                                            moment(date).format('YYYY/MM/DD')
                                        )
                                    ) : (
                                        <span>{t('pick-date')}</span>
                                    )}
                                    <CalendarIcon className="ms-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            {openCalendar && (
                                <div
                                    ref={refCalendar}
                                    className="absolute start-4 top-full mt-2 inline-block max-w-max"
                                >
                                    <CustomCalendar
                                        date={date}
                                        setDate={setDate}
                                        // calendarTodayClassName="calendarToday"
                                        calendarSelectedDayClassName="!bg-green-500 text-white"
                                        minAge={0}
                                        maxAge={1}
                                    />
                                </div>
                            )}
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
                                                    placeholder={t('bank-name')}
                                                />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {countryData?.result?.map(
                                                    (item, index) => (
                                                        <SelectItem
                                                            key={`bank-${index}`}
                                                            value={item?.name}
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
                                filesID={setFilesID}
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
                            type="submit"
                            className="w-full rounded-xl"
                            disabled={!isSubmit}
                        >
                            {isPending ? (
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
                componentProps={{ amount, referenceCode }}
                trigger={''}
                className="h-full max-h-[80vh] max-w-md"
                open={isModal}
            />
        </div>
    )
}
