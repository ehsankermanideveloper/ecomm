import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import Modal2 from '@/components/modals/modal2'
import { Button, ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useStripePaymentLink } from '@/queries/order/useStripePaymentLink'
import { CardCoin } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { ReactNode, RefAttributes, useEffect, useState, type FC } from 'react'

interface CreateStripePaymentLinkProps {
    className?: string
    orderCode: string
    children?: ReactNode
    refetch?: () => void
}

const CreateStripePaymentLink: FC<
    CreateStripePaymentLinkProps &
        ButtonProps &
        RefAttributes<HTMLButtonElement>
> = ({ orderCode, className, refetch = () => {}, children, ...props }) => {
    const [open, setOpen] = useState<boolean>(false)

    const t = useTranslations()

    const {
        mutate: createPaymentLink,
        data,
        isPending,
    } = useStripePaymentLink()
    useEffect(() => {
        if (data?.success === true && data?.result?.client_secret) {
            setOpen(true)
        }
        refetch()
    }, [data])

    const handleCreatePaymentLink = (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
        e.preventDefault()
        e.stopPropagation()
        createPaymentLink({ orderCode })
    }

    return (
        <>
            <Modal2
                onClose={() => setOpen(false)}
                open={open}
                className="w-full max-w-[600px]"
                modalName={
                    <div
                        className="flex flex-col justify-start text-lg font-medium"
                        onClick={(e) => e.preventDefault()}
                    >
                        <div className="w-fit rounded-full bg-success-50 p-2">
                            <CardCoin
                                size={'2.5rem'}
                                className="rounded-full bg-success-100 p-2 text-success-500"
                            />
                        </div>
                        <span className="mt-4 text-grayscale-950">
                            {t('Pay-using-Debit/Credit-Card')}
                        </span>
                        <span className="mt-1 text-sm font-medium text-grayscale-700">
                            {t(
                                'retry-payment-for-your-oder-with-Debit/Credit-Card'
                            )}{' '}
                        </span>
                    </div>
                }
                component={
                    <div className="z-20 -mt-10">
                        <Stripe
                            orderCode={orderCode}
                            showButton={true}
                            clientSecret={data?.result?.client_secret}
                        />
                    </div>
                }
                trigger={<button></button>}
            />
            <Button
                {...props}
                // variant={'ghost'}
                loading={isPending}
                className={cn(' ', className)}
                onClick={handleCreatePaymentLink}
            >
                {children ?? t('payment')}
            </Button>
        </>
    )
}
export default CreateStripePaymentLink
