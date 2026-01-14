"use client"
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/ui/button'
import { Calendar, Call, Message, User } from 'iconsax-react'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { Field } from './Field'
import { InitUserDataType } from '@/_types/user'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { useTranslations } from 'next-intl'

interface IInformation {
    className?: string
    userData?:InitUserDataType['user']
}

export const Information: FC<IInformation> = ({userData, className }) => {
    const t = useTranslations()
    
    return (
        <div className='space-y-5'>
            <Avatar src='' alt='' className='h-24 w-24' fallback={<User size={44} className='text-grayscale-700' />} />
            <SectionDivider title={t('person-info')}>
                <ul className="space-y-2">
                    <li>
                        <Field Icon={User} name={t('name')} value={userData?.firstName+" "+userData?.lastName} />
                    </li>
                    <li>
                        <Field
                            Icon={Message}
                            name={t('email')}
                            value={userData?.email}
                        />
                    </li>
                    <li>
                        <Field Icon={Call} name={t('phone')} value={userData?.phone} />
                    </li>
                    <li>
                        <Field
                            Icon={Calendar}
                            name={t('birthday')}
                            value={<ShowDateAndTime date={userData?.birthDate} showDate />}
                        />
                    </li>
                </ul>

                <div className="flex">
                    <Button
                        type="button"
                        size={'sm'}
                        variant={'secondary'}
                        className="ms-auto"
                    >
                        {t('profile-edit')}
                    </Button>
                </div>
            </SectionDivider>
        </div>
    )
}
