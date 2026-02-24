'use client'
import { UserStatusEnum } from '@/app/[locale]/dashboard/profile/_components/badge.status'
import { UserDeletionRequestStatusEnum } from '@/_types/user'
import AccountDeletionPanel from '@/components/dashboard/deleteAccount/AccountDeletonPanel'
import { BadgeStatus } from '@/app/[locale]/dashboard/profile/_components/badge.status'
import { Button } from '@/components/ui/button'
import useLocaleDateFNS from '@/hooks/useLocaleDateFNS'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import useProfile from '@/queries/profile/useProfile'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
import { toast } from 'react-toastify'
import { SectionDivider } from '../SectionDivider'

interface IAccountDelete {
    className?: string
}

export const AccountDelete: FC<IAccountDelete> = ({ className }) => {
    const router = useRouter()
    const t = useTranslations()
    const { refetch, userData } = useUserData()
    const { date, time } = useLocaleDateFNS(new Date(), {
        dateFormat: 'd MMMM, yyyy',
        timeFormat: 'HH:mm',
    })

    const { cancelDeletion } = useProfile()

    const handleCancelRequest = () => {
        cancelDeletion.mutateAsync(undefined, {
            onSuccess: (res) => {
                if (res.success) {
                    router.push('/')
                    refetch()
                }

                toast[res.success ? 'success' : 'warn'](res.snackbar?.message)
            },
        })
    }
    return (
        <SectionDivider
            title={t('account')}
            className={cn('grid md:gap-10 gap-4 max-md:bg-white max-md:rounded-2xl max-md:p-4', className)}
        >
            {userData?.deletionRequestStatus &&
                userData?.deletionRequestStatus !==
                    UserDeletionRequestStatusEnum.CANCELED && (
                    <AccountDeletionPanel
                        createdAt="2022-09-05T16:01:00Z"
                        endsAt={new Date(
                            Date.now() +
                                (userData?.deletionRequestRemaining ||
                                userData?.deletionRequestRemaining == 0
                                    ? Number(
                                          userData?.deletionRequestRemaining
                                      ) * 1000
                                    : 15 * 60 * 1000)
                        ).toISOString()}
                        onCancel={() => /* call your API */ {}}
                    />
                )}

            <div className="flex max-md:flex-col max-md:items-start max-md:justify-start max-md:gap-4 items-end justify-between">
                <div className="space-y-3">
                    <p className="flex items-center gap-3 text-sm font-medium text-grayscale-950">
                        {t('account-status')}{' '}
                        <BadgeStatus
                            status={userData?.status as UserStatusEnum}
                        >
                            {userData?.status === UserStatusEnum.ACTIVE &&
                                t('active')}
                            {userData?.status === UserStatusEnum.INACTIVE &&
                                t('inactive')}
                            {userData?.status === UserStatusEnum.SUSPEND &&
                                t('suspend')}
                            {userData?.status === UserStatusEnum.DELETED &&
                                t('delete')}
                        </BadgeStatus>
                    </p>
                    <p className="text-sm text-grayscale-700">
                        {t('account-created')} {date} {t('at')} {time}
                    </p>
                </div>
                {userData?.deletionRequestStatus &&
                userData?.deletionRequestStatus !==
                    UserDeletionRequestStatusEnum.CANCELED ? (
                    <Button
                        type="button"
                        className="text bg-error-50 text-error-500 max-md:ms-auto"
                        variant={'ghost'}
                        onClick={handleCancelRequest}
                        disabled={cancelDeletion.isPending}
                    >
                        {t('cancel-delete-request')}{' '}
                        {cancelDeletion.isPending ? '...' : ''}
                    </Button>
                ) : (
                    <Button
                        type="button"
                        className="bg-error-50 text-xs font-semibold text-error-500 max-md:ms-auto"
                        onClick={() => router.push('/dashboard/profile/delete')}
                    >
                        {t('close-my-account')}
                    </Button>
                )}
            </div>
        </SectionDivider>
    )
}
