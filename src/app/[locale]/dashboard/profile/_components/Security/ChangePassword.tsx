'use client'
import ChangePasswordForm from '@/components/dashboard/CustomerProfile/component/ChangePasswordForm'
import CreatePasswordForm from '@/components/dashboard/CustomerProfile/component/CreatePasswordForm'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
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
                <p>{t('security-description')}</p>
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
                    <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                        <Lock size={20} className="text-warning-600" />
                    </div>
                }
                className='max-w-md'
            />
        </div>
    )
}
