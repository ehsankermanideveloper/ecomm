import Image from 'next/image'

type Props = { user: any }

export default function UserInfo({ user }: Props) {
    return (
        <div className="flex items-center gap-2 rounded-xl bg-primary-50 p-6 lg:bg-white lg:p-0">
             <Image
                   loading="lazy"
                src={'/images/dashboard/user.jpg'}
                priority={false}
                alt={''}
                width={48}
                height={48}
                className="rounded-full"
            />
            <div className='flex flex-col gap-2'>
                <span className="m-0 text-lg font-semibold leading-none text-[#070707]">
                    {user?.firstName} {user?.lastName}
                </span>
                <span className="text-xs font-normal text-[#888]" dir="ltr">
                    {user?.email || user?.phone}
                </span>
            </div>

            {/* <Link href={'/dashboard/profile'} className="ms-auto">
                <Edit size="1.5rem" color="#3D3D3D" />
            </Link> */}
        </div>
    )
}
