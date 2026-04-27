import { z } from 'zod'

export const bankDetailsSchema = z
    .object({
        accountName: z
            .string()
            .min(1, 'نام صاحب حساب الزامی است')
            .min(2, 'نام صاحب حساب باید حداقل ۲ حرف باشد'),
        // accountType در فرم نیست و در API به صورت hardcoded ارسال می‌شود
        accountType: z.string().optional(),
        accountNumber: z
            .string()
            .min(1, 'شماره حساب الزامی است')
            .regex(
                /^\d{6,}$/,
                'شماره حساب باید حداقل ۶ رقم و فقط شامل اعداد باشد'
            ),
        bankId: z.string().min(1, 'انتخاب بانک الزامی است'),

        // فیلدهای اضافی
        accountHolderName: z.string().optional(),
        bankName: z.string().optional(),
        confirmAccountNumber: z.string().min(1, 'تکرار شماره حساب الزامی است'),
        iban: z.string().optional(),
        swiftCode: z.string().optional(),
    })
    .refine((data) => data.accountNumber === data.confirmAccountNumber, {
        message: 'شماره حساب و تکرار آن باید یکسان باشند',
        path: ['confirmAccountNumber'],
    })

export const cancelOrderSchema = z.object({
    reason: z.string().min(1, 'لطفاً دلیل لغو سفارش را انتخاب کنید'),
    additionalNotes: z.string().min(1, 'یادداشت‌های اضافی الزامی است').optional(),
    refundMethod: z.string().optional(),
})
