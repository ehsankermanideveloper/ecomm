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
}

const ShowField: FC<ShowFieldProps> = ({
    editForm,
    label,
    status,
    value,
    className,
    modalName,
    valueStyle,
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
                'z-20 flex w-full flex-row items-center justify-between rounded-2xl bg-white p-4 lg:p-6',
                className
            )}
        >
            <div className="flex w-full flex-col gap-2">
                <div className="flex w-full items-center justify-start gap-4">
                    <span className="text-base font-medium text-[#888888]">
                        {label}
                    </span>
                    {status && value && (
                        <span
                            className={cn(
                                'rounded-md px-4 py-[0.125rem] text-xs font-bold text-white',
                                status === VerifyStatus.VERIFIED &&
                                    'bg-[#20BF86]',
                                status === VerifyStatus.PENDING &&
                                    'bg-[#C69B08]',
                                status === VerifyStatus.REJECTED &&
                                    'bg-[#CB4137]'
                            )}
                        >
                            {statusText[status]}
                        </span>
                    )}
                    <Modal2
                        onClose={clearParams}
                        className="h-auto w-full max-lg:items-center lg:max-w-md"
                        modalName={modalName}
                        component={editForm}
                        trigger={
                            <Button
                                type="button"
                                variant="ghost"
                                className="ms-3 p-0 text-grayscale-800 hover:bg-transparent"
                            >
                                {value ? (
                                    <Edit2 size="1.5rem" />
                                ) : (
                                    <Add size="1.5rem" />
                                )}
                            </Button>
                        }
                    />
                </div>
                <span
                    style={valueStyle}
                    className={cn(
                        'w-fit font-semibold text-[#252525] lg:text-xl'
                    )}
                >
                    {value}
                </span>
            </div>
        </div>
    )
}
export default ShowField
