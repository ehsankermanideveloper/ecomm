'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

type Inputs = {
    code: string
}
export default function DiscountCart() {
    const t = useTranslations()
    const { addDiscountCart, deleteDiscountCart, refetch, cart } =
        useCartActions()
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        watch,
    } = useForm<Inputs>({
        defaultValues: {
            code: '',
        },
    })
    const onSubmit: SubmitHandler<Inputs> = (data) => {
        if (!cart?.setting?.canPlaceOrder) {
            toast.error(t('cart-price', { position: 'top-center' }))
            setValue('code', '')
            return
        }
        addDiscountCart({ code: data.code }).then((res) => {
            if (res?.success) {
                refetch()
                toast.success(res.snackbar?.message)
            }
        })

        setValue('code', '')
    }

    const handleDelete = () => {
        deleteDiscountCart().then((res) => {
            if (res?.success) {
                refetch()
                toast.success(res.snackbar?.message)
            } else toast.error(res?.snackbar?.message)
        })
    }

    return (
        <div className="w-full space-y-2">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex w-full items-center gap-2"
            >
                <Input
                    type="text"
                    {...register('code', {
                        required: t('discount-empty'),
                    })}
                    placeholder={t('discount-code')}
                    className="bg-white"
                />
                <Button
                    type="submit"
                    className="bg-primary-100 px-4 py-2.5 text-sm text-primary-600"
                    disabled={!watch('code')}
                >
                    {t('apply-discount-code')}
                </Button>
            </form>
            {errors.code && (
                <p className="px-3 text-sm text-error-600">
                    {errors.code.message}
                </p>
            )}
            {cart?.discountCode?.code && (
                <div className="flex items-center gap-2">
                    <div className="relative flex items-center gap-1 rounded-lg border border-primary-700 bg-primary-50 py-0.5 pe-1.5 ps-2 text-sm text-primary-700">
                        {cart?.discountCode?.code}
                        <Button
                            type="button"
                            variant={'ghost'}
                            className="h-4 w-4 p-0 text-xs text-grayscale-950"
                            onClick={handleDelete}
                        >
                            x
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
