'use client'
import { WalletCheck } from 'iconsax-react'

import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { UploadImage } from '@/components/form'
import { FileType } from '@/components/form/uploadImage/type'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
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
import { cn } from '@/lib/utils'
import useAddReceipt from '@/queries/bankTransfer/useAddReceipt'
import useOrderCountry from '@/queries/bankTransfer/useOrderContary'
import useBankTransferRemaining from '@/queries/order/useBankTransferRemaining'
import { useQueryClient } from '@tanstack/react-query'
import { CalendarIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import BankPaymentModal from '../modal'
import disableOnWheel from '@/lib/disableOnWheel'

type Props = {
    orderDate: string | undefined
    orderCode: string | undefined
    className?: string
    maxHeightForm?: string
    handleClose: () => void
}
export default function BankPaymentConfirmation({
    orderDate,
    className,
    orderCode,
    maxHeightForm,
    handleClose,
}: Props) {
    const queryClient = useQueryClient()
    const [filesID, setFilesID] = useState<FileType[]>([])
    const [errorFile, setErrorFile] = useState<string | undefined>()
    const [isSubmit, setIsSubmit] = useState(false)
    const [referenceCode, setReferenceCode] = useState<string | undefined>()
    const [amount, setAmount] = useState<string | undefined>()
    const [date, setDate] = useState<Date>()
    const [openCalendar, setOpenCalendar] = useState<boolean>(false)

    const { data: countryData } = useOrderCountry(orderCode)

    const { mutateAsync, isPending } = useAddReceipt()

    const { data } = useBankTransferRemaining(orderCode ?? '')

    const remaining = data?.result?.remaining?.pending?.fixed?.value

    const [isModal, setIsModal] = useState<boolean>(false)

    const FormSchema = z.object({
        date: z.date({
            required_error: 'Date of payment is required.',
        }),
        bank: z.string({
            required_error: 'Name of bank is required.',
        }),
        code: z
            .string({
                required_error: 'Code of transaction is required.',
            })
            .default(String(orderCode) ?? ''),
        amount: z
            .string({
                required_error: 'Amount paid is required.',
            })
            .refine(
                (val) => {
                    const remainingAmount =
                        data?.result?.remaining?.pending?.fixed?.value ?? 0
                    return Number(val) > 0 && Number(val) <= Number(remainingAmount)
                },
                () => {
                    return {
                        message: `Amount paid should be less than or equal to the ${remaining} `,
                    }
                }
            )
            .refine(
                (val) => {
                    return Number(val) > 0
                },
                () => {
                    return {
                        message: `Amount paid should be greater than 0`,
                    }
                }
            )
            .default(
                String(data?.result?.remaining?.pending?.fixed?.value ?? '')
            ),
        note: z.string().optional(),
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
            setErrorFile('Please enter your receipt image.')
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
                        description: data?.note ?? '',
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
                            note: '',
                        })
                        setFilesID([])
                        toast.success(res?.snackbar?.message)
                        handleClose()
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

    return (
        <div
            className={cn(
                'flex w-full flex-col items-start lg:w-[470px]',
                className
            )}
        >
            <div className="flex aspect-square w-12 flex-row items-center justify-center rounded-full bg-success-100">
                <WalletCheck className="h-8 w-8 rounded-full bg-success-200 p-1 text-success-600" />
            </div>

            <p className="text-lg font-semibold text-base-black">
                Bank Payment Confirmation
            </p>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                    <div
                        className={cn(
                            'relative w-full overflow-y-auto',
                            maxHeightForm ? 'py-4' : ''
                        )}
                        style={{ maxHeight: maxHeightForm ?? 'auto' }}
                    >
                        <FormItem className="relative col-span-12 flex flex-col">
                            <FormLabel className="text-grayscale-800">
                                Payment Transfer Date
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
                                        format(date, 'PPP')
                                    ) : (
                                        <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            {openCalendar && (
                                <Calendar
                                    className="absolute top-12 z-50 rounded-2xl border border-grayscale-300 bg-white"
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    disabled={(date) => {
                                        const today = new Date()
                                        today.setHours(0, 0, 0, 0)
                                        const orderDateObj = new Date(
                                            orderDate ?? ''
                                        )
                                        orderDateObj.setHours(0, 0, 0, 0)
                                        return (
                                            date < orderDateObj || date > today
                                        )
                                    }}
                                    initialFocus
                                />
                            )}
                            <FormMessage />
                        </FormItem>

                        <FormField
                            control={form.control}
                            name="bank"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-2">
                                    <FormLabel className="text-grayscale-800">
                                        Bank Name
                                    </FormLabel>
                                    <div>
                                        <Select
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Bank Name" />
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
                                        Transaction Reference No.
                                    </FormLabel>
                                    <div style={{ direction: 'ltr' }}>
                                        <Input
                                            placeholder="Transaction Reference No."
                                            className="focus-visible:ring-0"
                                            value={field.value}
                                            onChange={field.onChange}
                                        />
                                        <FormMessage />
                                    </div>
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="amount"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-2">
                                    <FormLabel className="text-grayscale-800">
                                        Amount Paid
                                    </FormLabel>
                                    <div>
                                        <Input
                                            placeholder="Please Enter Amount Paid"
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
                            name="note"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-2">
                                    <FormLabel className="text-grayscale-800">
                                        Notes
                                    </FormLabel>
                                    <div>
                                        <Input
                                            placeholder="Notes"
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
                                label="Upload Receipt"
                                filesID={setFilesID}
                            />
                            {errorFile && (
                                <p className="-mt-1 text-sm text-error-500">
                                    {errorFile}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="p-6">
                        <Button
                            type="submit"
                            className="w-full rounded-xl"
                            disabled={!isSubmit}
                        >
                            {isPending ? (
                                <div className="aspect-square w-5 animate-spin rounded-full border-b-2 border-t-2 border-white" />
                            ) : (
                                'Submit'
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
                className="h-auto max-w-md"
                open={isModal}
            />
        </div>
    )
}
