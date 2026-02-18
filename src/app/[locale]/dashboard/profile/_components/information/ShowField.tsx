import { VerifyStatus } from '@/_types/user'
import useParams from '@/components/auth/hooks/useParams'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Add, Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { FC, ReactNode } from 'react'

interface ShowFieldProps {
    editForm?:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
    label: string | ReactNode
    status?: VerifyStatus
    value?: string | ReactNode
    className?: string
    modalName?: ReactNode
    valueStyle?: React.CSSProperties
    Icon?: ReactNode
}

const ShowField: FC<ShowFieldProps> = ({
    editForm,
    label,
    status,
    value,
    className,
    modalName,
    valueStyle,
    Icon,
}) => {
    const t = useTranslations()
    const statusText = {
        3: t('confirmed'),
        2: t('pending'),
        1: t('rejected'),
    }
    const { clearParams } = useParams()

    return (
        <div
            className={cn(
                'flex w-full items-center justify-start gap-4',
                className
            )}
        >
            <span
                datatype="title"
                className="inline-flex gap-2 font-medium text-grayscale-700"
            >
                {Icon}
                {label}
            </span>

            <div className="flex items-center gap-4">
                <span
                    datatype="value"
                    style={valueStyle}
                    className={cn('font-medium text-grayscale-950')}
                >
                    {value}
                </span>
                {status && value && (
                    <span
                        className={cn(
                            'rounded-full border px-2 py-0.5 text-sm font-medium',
                            status === VerifyStatus.VERIFIED &&
                                'border-success-200 bg-success-50 text-success-600',
                            status === VerifyStatus.PENDING &&
                                'border-warning-200 bg-warning-50 text-warning-600',
                            status === VerifyStatus.REJECTED &&
                                'border-error-200 bg-error-50 text-error-600'
                        )}
                    >
                        {statusText[status]}
                    </span>
                )}
                <Modal2
                    onClose={clearParams}
                    className="h-auto w-full max-lg:items-center lg:max-w-[400px]"
                    modalName={modalName}
                    component={editForm}
                    trigger={
                        <Button
                            type="button"
                            variant="ghost"
                            className="p-0 text-primary-500 hover:bg-transparent hover:text-primary-500/80"
                        >
                            {value ? <Edit2 size={24} /> : <Add size={24} />}
                        </Button>
                    }
                />
            </div>
        </div>
    )
}
export default ShowField
