import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useStripePaymentLink } from '@/queries/order/useStripePaymentLink'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, type FC } from 'react'

interface CreateStripePaymentLinkProps {
    className?: string
    orderCode: string
}

const CreateStripePaymentLink: FC<CreateStripePaymentLinkProps> = ({
    orderCode,
    className,
}) => {
    const { locale } = useParams()
    const t = useTranslations()
    const { push } = useRouter()
    const {
        mutate: createPaymentLink,
        data,
        isPending,
    } = useStripePaymentLink()
    useEffect(() => {
        if (data?.success === true && data?.result?.client_secret) {
            push(
                `/${locale}/checkout/gateway/${data?.result?.client_secret}/${orderCode}`
            )
        }
    }, [data])

    const handleCreatePaymentLink = (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
        e.preventDefault()
        e.stopPropagation()
        createPaymentLink({ orderCode })
    }

    return (
        <Button
            variant={'ghost'}
            loading={isPending}
            className={cn(
                'min-w-24 bg-primary-100 text-primary-600 underline hover:bg-primary-100 hover:text-primary-600',
                className
            )}
            onClick={handleCreatePaymentLink}
        >
            {t('payment')}
        </Button>
    )
}
export default CreateStripePaymentLink
