'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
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
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import useAvailableBanks from '@/queries/order/useAvailableBanks'
import { zodResolver } from '@hookform/resolvers/zod'
import { Cards } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useMemo } from 'react'
import { useForm, useFormContext } from 'react-hook-form'
import { z } from 'zod'
import { bankDetailsSchema } from './schemas'
import { useResetFormOnClose } from '@/hooks/useResetFormOnClose'

interface BankAccountDetailsModalProps {
    orderCode?: string
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    onSubmit?: (bankDetails: BankDetailsData) => void
}

export interface BankDetailsData {
    accountName: string
    accountNumber: string
    bankId: string
    accountHolderName?: string
    bankName?: string
    confirmAccountNumber?: string
    iban?: string
    swiftCode?: string
}

type BankAccountFormValues = z.infer<typeof bankDetailsSchema>

function BankAccountDetailsModalContent({
    open,
    onClose,
    onOpenChange,
    onSubmit,
    orderCode,
}: BankAccountDetailsModalProps) {
    const dir = useDir()
    const { isDesktop: responsiveIsDesktop } = useResponsive()
    const t = useTranslations('bankRefund')

    const form = useFormContext<BankAccountFormValues>()

    const {
        control,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = form

    const { data: banks, isLoading: banksLoading } = useAvailableBanks(
        orderCode,
        !!open
    )

    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    // Watch bankId changes to auto-fill IBAN and Swift Code from API data
    const bankId = watch('bankId')

    useEffect(() => {
        if (bankId && banks) {
            const selectedBank = banks.find((bank) => bank.id === bankId)
            if (selectedBank) {
                // Auto-fill IBAN and Swift Code from bank data
                if (selectedBank.iban) {
                    setValue('iban', selectedBank.iban)
                }
                if (selectedBank.swiftCode) {
                    setValue('swiftCode', selectedBank.swiftCode)
                }
            }
        }
    }, [bankId, banks, setValue])

    // Reset form when modal closes
    useResetFormOnClose(
        form,
        {
            accountName: '',
            accountNumber: '',
            bankId: '',
            accountType: 'current',
            accountHolderName: '',
            bankName: '',
            confirmAccountNumber: '',
            iban: '',
            swiftCode: '',
        },
        open
    )

    const onFormSubmit = (data: BankAccountFormValues) => {
        const bankDetails: BankDetailsData = {
            accountName: data.accountName,
            accountNumber: data.accountNumber,
            bankId: data.bankId,
            accountHolderName: data.accountHolderName || '',
            bankName: data.bankName || '',
            confirmAccountNumber: data.confirmAccountNumber || '',
            iban: data.iban || '',
            swiftCode: data.swiftCode || '',
        }
        onSubmit?.(bankDetails)
        onOpenChange?.(false)
    }

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            onOpenChange={onOpenChange}
            modalName={isDesktop ? undefined : t('title')}
            desktopWidth="max-w-[480px]"
            desktopHeight="max-h-[85vh]"
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) => (
                <form
                    onSubmit={handleSubmit(onFormSubmit)}
                    className={cn(
                        'relative w-full',
                        !isDesktop && 'flex h-full flex-col'
                    )}
                >
                    {/* Desktop: Header with Icon */}
                    {isDesktop && (
                        <div className="mb-4 flex flex-col gap-3">
                            <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-500">
                                <Cards size={24} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {t('title')}
                                </p>
                                <p className="text-sm text-grayscale-700">
                                    {t('description')}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div
                        className={cn(
                            'flex flex-1 flex-col gap-4 overflow-y-auto',
                            !isDesktop && 'pt-4'
                        )}
                    >
                        {/* Mobile: Title */}
                        {!isDesktop && (
                            <div className="flex flex-col gap-1">
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {t('title')}
                                </p>
                                <p className="text-sm text-grayscale-700">
                                    {t('description')}
                                </p>
                            </div>
                        )}

                        {/* Bank Name - Select from API */}
                        <FormField
                            control={control}
                            name="bankId"
                            render={({ field }) => (
                                <FormItem className="space-y-1">
                                    <FormLabel className="text-sm text-grayscale-700">
                                        {t('bankName')}
                                    </FormLabel>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                        dir={dir}
                                        disabled={banksLoading}
                                    >
                                        <FormControl>
                                            <SelectTrigger className="text-grayscale-950">
                                                <SelectValue
                                                    placeholder={t(
                                                        'selectBankPlaceholder'
                                                    )}
                                                />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="text-grayscale-950">
                                            {banks?.map((bank) => (
                                                <SelectItem
                                                    key={bank.id}
                                                    value={bank.id}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        {bank.logo && (
                                                            <Image
                                                                src={bank.logo}
                                                                alt={bank.name}
                                                                width={20}
                                                                height={20}
                                                            />
                                                        )}
                                                        {bank.name}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Account Name */}
                        <FormField
                            control={control}
                            name="accountName"
                            render={({ field }) => (
                                <FormItem className="space-y-1">
                                    <FormLabel className="text-sm text-grayscale-700">
                                        {t('accountHolderName')}
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder={t(
                                                'accountHolderNamePlaceholder'
                                            )}
                                            className="text-grayscale-950"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Account Number */}
                        <FormField
                            control={control}
                            name="accountNumber"
                            render={({ field }) => (
                                <FormItem className="space-y-1">
                                    <FormLabel className="text-sm text-grayscale-700">
                                        {t('accountNumber')}
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder={t(
                                                'accountNumberPlaceholder'
                                            )}
                                            className="text-grayscale-950"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Confirm Account Number */}
                        <FormField
                            control={control}
                            name="confirmAccountNumber"
                            render={({ field }) => (
                                <FormItem className="space-y-1">
                                    <FormLabel className="text-sm text-grayscale-700">
                                        {t('confirmAccountNumber')}
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder={t(
                                                'confirmAccountNumberPlaceholder'
                                            )}
                                            className="text-grayscale-950"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* IBAN */}
                        <FormField
                            control={control}
                            name="iban"
                            render={({ field }) => (
                                <FormItem className="space-y-1">
                                    <FormLabel className="text-sm text-grayscale-700">
                                        {t('iban')}
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder={t('ibanPlaceholder')}
                                            className="text-grayscale-950"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Swift Code */}
                        <FormField
                            control={control}
                            name="swiftCode"
                            render={({ field }) => (
                                <FormItem className="space-y-1">
                                    <FormLabel className="text-sm text-grayscale-700">
                                        {t('swiftCode')}
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder={t(
                                                'swiftCodePlaceholder'
                                            )}
                                            className="text-grayscale-950"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    {/* Actions */}
                    <div
                        className={cn(
                            'flex flex-col gap-2 px-6 py-4',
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
                                {t('cancel')}
                            </Button>
                            <Button
                                type="submit"
                                className={cn(
                                    isDesktop ? 'flex-none px-6' : 'flex-1'
                                )}
                            >
                                {t('submit')}
                            </Button>
                        </div>
                    </div>
                </form>
            )}
        </ResponsiveModal>
    )
}

export default function BankAccountDetailsModal(
    props: BankAccountDetailsModalProps
) {
    const form = useForm<BankAccountFormValues>({
        resolver: zodResolver(bankDetailsSchema),
        defaultValues: {
            accountName: '',
            accountNumber: '',
            bankId: '',
            accountType: 'current',
            accountHolderName: '',
            bankName: '',
            confirmAccountNumber: '',
            iban: '',
            swiftCode: '',
        },
        mode: 'onChange',
    })

    return (
        <Form {...form}>
            <BankAccountDetailsModalContent {...props} />
        </Form>
    )
}
