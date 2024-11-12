'use client'
import { Calendar1, CardTick } from 'iconsax-react'

import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { UploadImage } from '@/components/form'
import { FileType } from '@/components/form/uploadImage/type'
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
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import useAddReceipt from '@/queries/bankTransfer/useAddReceipt'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import useOrderCountry from '@/queries/bankTransfer/useOrderContary'
import { useRouter } from '@/navigation'
import { useQueryClient } from '@tanstack/react-query'
import Modal2 from '@/components/modals/modal2'
import BankPaymentModal from '../modal'

type Props = {
    orderCode: string
    className?: string
    maxHeightForm?: string
    handleClose: () => void
}
export default function BankPaymentConfirmation({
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

    const { data: countryData } = useOrderCountry(orderCode)
    const { mutateAsync, isPending } = useAddReceipt()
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
        amount: z.string({
            required_error: 'Amount paid is required.',
        }),
        note: z.string({
            required_error: 'Note is required.',
        }),
    })

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
    })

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
                        description: data?.note,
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
                'flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border',
                className
            )}
        >
            <div className="p-6">
                <div className="mx-auto flex aspect-square w-24 items-center justify-center rounded-full bg-success-100">
                    <CardTick size={40} className="text-success-500" />
                </div>
                <p className="text-2xl font-bold text-base-black">
                    Bank Payment Confirmation
                </p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                    <div
                        className={cn(
                            'relative w-full space-y-4 overflow-y-auto px-6',
                            maxHeightForm ? 'py-4' : ''
                        )}
                        style={{ maxHeight: maxHeightForm ?? 'auto' }}
                    >
                        <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-2">
                                    <FormLabel className="text-grayscale-800">
                                        Payment Transfer Date
                                    </FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant={'outline'}
                                                    className={cn(
                                                        'w-full font-normal',
                                                        !field.value &&
                                                            'text-muted-foreground'
                                                    )}
                                                >
                                                    {field.value ? (
                                                        format(
                                                            field.value,
                                                            'PPP'
                                                        )
                                                    ) : (
                                                        <span>Pick a date</span>
                                                    )}
                                                    <Calendar1
                                                        variant="Outline"
                                                        className="ml-auto opacity-50"
                                                        size={20}
                                                    />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto p-0"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) =>
                                                    date > new Date() ||
                                                    date <
                                                        new Date('1900-01-01')
                                                }
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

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
                                    <div>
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
