'use client'
import { InitUserDataType } from '@/_types/user'
import { Avatar } from '@/components/avatar'
import { User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { UserDetails } from './UserDetails'
import { UserEdit } from './UserEdit'

interface IInformation {
    className?: string
    userData?: InitUserDataType['user']
}

export const Information: FC<IInformation> = ({ userData, className }) => {
    const query = useSearchParams()
    const status = query.get('status')==='edit'
    const t = useTranslations()

    return (
        <div className="space-y-5">
            <Avatar
                src={userData?.avatarUrl as string}
                alt=""
                className="h-24 w-24"
                fallback={<User size={44} className="text-grayscale-700" />}
            />

            <SectionDivider title={t('person-info')}>
                {status? (
                    <UserEdit userData={userData} />
                ) : (
                    <UserDetails userData={userData} />
                )}
            </SectionDivider>
        </div>
    )
}
