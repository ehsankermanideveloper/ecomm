import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useUrl from '@/hooks/useUrl'
import { cn } from '@/lib/utils'
import { usePathname, useRouter } from '@/navigation'
import { VerifyStatus } from '@/queries/user/getUserData'
import { Add, Edit2, Lock } from 'iconsax-react'
import type { FC, ReactNode } from 'react'

interface ShowFieldProps {
    editForm?:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
    label: string | ReactNode
    status?: VerifyStatus
    value?: string
    className?: string
    modalName?: ReactNode
}

const ShowField: FC<ShowFieldProps> = ({
    editForm,
    label,
    status,
    value,
    className,
    modalName,
}) => {
    const statusText = {
        3: 'Confirmed',
        2: 'Pending',
        1: 'Rejected',
    }

    return (
        <div
            className={cn(
                'flex w-full flex-row items-center justify-between rounded-2xl bg-white p-6',
                className
            )}
        >
            <div className="flex flex-col gap-2">
                <div className="flex flex-row items-center justify-start gap-4">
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
                </div>
                <span className={cn('text-xl font-semibold text-[#252525]')}>
                    {value}
                </span>
            </div>

            <Modal2
                className="h-auto w-full md:max-w-md"
                modalName={modalName}
                component={editForm}
                trigger={
                    <Button type="button" variant="ghost">
                        {value ? (
                            <Edit2 size="1.5rem" color="#000000" />
                        ) : (
                            <Add size="1.5rem" color="#000000" />
                        )}
                    </Button>
                }
            />
        </div>
    )
}
export default ShowField
