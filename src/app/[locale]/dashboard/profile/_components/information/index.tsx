"use client"
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/ui/button'
import { Calendar, Call, Message, User } from 'iconsax-react'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { Field } from './Field'
import { InitUserDataType } from '@/_types/user'
import ShowDateAndTime from '@/components/ShowDateAndTime'

interface IInformation {
    className?: string
    userData?:InitUserDataType['user']
}

export const Information: FC<IInformation> = ({userData, className }) => {
    
    return (
        <div className='space-y-5'>
            <Avatar src='' alt='' className='h-24 w-24' fallback={<User size={44} className='text-grayscale-700' />} />
            <SectionDivider title="اطلاعات شخصی">
                <ul className="space-y-2">
                    <li>
                        <Field Icon={User} name="نام" value={userData?.firstName+" "+userData?.lastName} />
                    </li>
                    <li>
                        <Field
                            Icon={Message}
                            name="ایمیل"
                            value={userData?.email}
                        />
                    </li>
                    <li>
                        <Field Icon={Call} name="تلفن" value={userData?.phone} />
                    </li>
                    <li>
                        <Field
                            Icon={Calendar}
                            name="تاریخ تولد"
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
                        ویرایش پروفایل
                    </Button>
                </div>
            </SectionDivider>
        </div>
    )
}
