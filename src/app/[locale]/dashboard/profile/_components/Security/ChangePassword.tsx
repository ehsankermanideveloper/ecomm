'use client'
import ChangePasswordForm from '@/app/[locale]/dashboard/profile/_components/ChangePasswordForm'
import CreatePasswordForm from '@/app/[locale]/dashboard/profile/_components/CreatePasswordForm'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { Button } from '@/components/ui/button'
import { Locale } from '@/i18n/routing'
import { formatDate } from '@/lib/formateDate'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import useUserData from '@/queries/user/useUserData'
import { Lock } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { FC, useState } from 'react'

interface IChangePassword {
    className?: string
}

export const ChangePassword: FC<IChangePassword> = ({ className }) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { userData } = useUserData()
    const locale = useLocale() as Locale
    const [formMode, setFormMode] = useState<'create' | 'change'>('create')

    return (
        <div
            className={cn(
                'flex items-end justify-between max-md:flex-col max-md:items-start max-md:justify-start max-md:gap-4',
                className
            )}
        >
            <div className="text-grayscale-700">
                <strong className="font-semibold text-grayscale-900">
                    {t('password')}
                </strong>
                <p>
                    {userData === undefined
                        ? ''
                        : !userData?.hasPassword
                          ? t('security-description')
                          : t('last-password-change', {
                                time: formatDate(
                                    userData?.passwordUpdatedAt ??
                                        userData?.createdAt,
                                    locale,
                                    {
                                        timeZone: 'Asia/Kabul',
                                        format: 'dd MMMM yyyy',
                                    }
                                ),
                            })}
                </p>
            </div>
            <ResponsiveModal
                onOpenChange={(open) => {
                    if (open) {
                        setFormMode(
                            userData?.hasPassword ? 'change' : 'create'
                        )
                    }
                }}
                trigger={
                    <Button
                        type="button"
                        size={'sm'}
                        variant={'secondary'}
                        className="max-md:ms-auto"
                    >
                        {userData?.hasPassword
                            ? t('password-change')
                            : t('Set-a-Password')}
                    </Button>
                }
                modalName={
                    isDesktop ? (
                        <div className="-mt-3 flex aspect-square w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                            <Lock size={20} />
                        </div>
                    ) : (
                        t('password-change')
                    )
                }
                className="max-w-md"
            >
                {(props) =>
                    formMode === 'change' ? (
                        <ChangePasswordForm key="change" {...props} />
                    ) : (
                        <CreatePasswordForm key="create" {...props} />
                    )
                }
            </ResponsiveModal>
        </div>
    )
}
