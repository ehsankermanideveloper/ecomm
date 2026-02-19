'use client'
import ChangePasswordForm from '@/app/[locale]/dashboard/profile/_components/ChangePasswordForm'
import CreatePasswordForm from '@/app/[locale]/dashboard/profile/_components/CreatePasswordForm'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/formateDate'
import { cn } from '@/lib/utils'
import useUserData from '@/queries/user/useUserData'
import { Lock } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface IChangePassword {
    className?: string
}

export const ChangePassword: FC<IChangePassword> = ({ className }) => {
    const t = useTranslations()
    const { userData } = useUserData()

    return (
        <div className={cn('flex items-end justify-between', className)}>
            <div className="text-grayscale-700">
                <strong className="font-semibold text-grayscale-900">
                    {t('password')}
                </strong>
                <p>
                    {userData === undefined
                        ? ''
                        : !userData?.hasPassword
                          ? t('security-description')
                          : userData?.passwordUpdatedAt
                            ? t('last-password-change', {
                                  time: formatDate(userData?.passwordUpdatedAt),
                              })
                            : t('security-description')}
                </p>
            </div>
            <Modal2
                trigger={
                    <Button type="button" size={'sm'} variant={'secondary'}>
                        {userData?.hasPassword
                            ? t('password-change')
                            : t('Set-a-Password')}
                    </Button>
                }
                component={
                    userData?.hasPassword
                        ? ChangePasswordForm
                        : CreatePasswordForm
                }
                modalName={
                    <div className="-mt-3 flex aspect-square w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                        <Lock size={20} />
                    </div>
                }
                className="max-w-md"
            />
        </div>
    )
}
