import { VerifyStatus } from '@/_types/user'
import useParams from '@/components/auth/hooks/useParams'
import Modal2 from '@/components/modals/modal2'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Add, ArrowLeft, ArrowLeft2, Edit2 } from 'iconsax-react'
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
    const {isDesktop} = useResponsive()
    const statusText = {
        3: t('confirmed'),
        2: t('pending'),
        1: t('rejected'),
    }
    const { clearParams } = useParams()

    const Badge = ()=>status && value && (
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
    )

    return (
        <div
            className={cn(
                'flex w-full max-md:flex-col md:items-center justify-start md:gap-4 max-md:border-b last:border-b-0 border-grayscale-200 max-md:mb-4',
                className
            )}
        >
            <span
                datatype="title"
                className="inline-flex gap-2 font-medium text-grayscale-700 max-md:text-sm"
            >
                {isDesktop && Icon}
                {label}

                {!isDesktop && <Badge />}
            </span>

            <div className="flex items-center gap-4">
                <span
                    datatype="value"
                    style={valueStyle}
                    className={cn('font-medium text-grayscale-950 max-md:text-sm')}
                >
                    {value}
                </span>
                {isDesktop && <Badge />}
                <ResponsiveModal
                    onClose={clearParams}
                    className="w-full max-lg:items-center lg:max-w-[400px]"
                    modalName={modalName}
                    trigger={
                        <Button
                            type="button"
                            variant="ghost"
                            className="p-0 text-primary-500 hover:bg-transparent hover:text-primary-500/80 max-md:ms-auto"
                        >
                            { value ? <Edit2 size={24} /> : <Add size={24} />}
                        </Button>
                    }
                >
                    {editForm}
                </ResponsiveModal>
            </div>
        </div>
    )
}
export default ShowField
