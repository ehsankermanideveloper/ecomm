import Image from '@/components/image'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { Edit } from 'iconsax-react'
import React from 'react'

export default function UserInfo() {
    const userData = useAppSelector(selectAuth)
    const user = userData?.user

    return (
        <div className="flex items-center gap-2 rounded-xl bg-primary-50 p-6 lg:bg-white lg:p-0">
            <Image
                src={user?.avatarUrl ?? '/images/dashboard/user.jpg'}
                alt={''}
                width={48}
                height={48}
                className="rounded-full"
            />
            <div>
                <p className="m-0 text-lg font-semibold leading-none text-[#070707]">
                    {user?.firstName}
                </p>
                <span className="text-xs font-normal text-[#888]">
                    {user?.phone}
                </span>
            </div>

            <Link href={'/dashboard/profile'} className="ms-auto">
                <Edit size="1.5rem" color="#3D3D3D" />
            </Link>
        </div>
    )
}
