'use client'
import { InitUserDataType, UserDeletionRequestStatusEnum } from '@/_types/user';
import { cn } from '@/lib/utils';
import { FC } from 'react';
import { SectionDivider } from '../SectionDivider';
import { useTranslations } from 'next-intl';
import AccountDeletionPanel from '@/components/dashboard/deleteAccount/AccountDeletonPanel';
import { Button } from '@/components/ui/button';
import useLocaleDateFNS from '@/hooks/useLocaleDateFNS';
import useProfile from '@/queries/profile/useProfile';
import { useRouter } from '@/navigation';
import useUserData from '@/queries/user/useUserData';
import { toast } from 'react-toastify';

interface IAccountDelete {
  className?: string
    userData?:InitUserDataType['user']
}

export const AccountDelete:FC<IAccountDelete> = ({ className ,userData}) => {
        const router = useRouter()
        const t = useTranslations()
        const {  refetch } = useUserData()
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
    <SectionDivider title={t('account')} className={cn('grid gap-10',className)}>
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

                <div className="flex items-end justify-between">
                    <div className="space-y-3">
                        <p className="text-sm font-medium text-grayscale-950">
                            {t('account-status')}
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
                            className="text bg-error-50 text-error-700"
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
                            className="text-xs font-semibold"
                            onClick={() =>
                                router.push('/dashboard/profile/delete')
                            }
                        >
                            {t('close-my-account')}
                        </Button>
                    )}
                </div>
    </SectionDivider>
  );
};
