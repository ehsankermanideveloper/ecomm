import { Heart, ProfileCircle, ShoppingCart } from 'iconsax-react'
import type { FC } from 'react'
import ShoppingCartIcon from '../ShoppingCartIcon.tsx'

interface UserInfoProps {}

const UserInfo: FC<UserInfoProps> = ({}) => {
    return (
        <ul className="flex flex-row h-11 my-auto justify-center gap-6">
            <li className='flex flex-row'>
                <ProfileCircle size="24" color="#070707" />
                <span className='text-sm font-normal flex flex-col gap-2 items-start'>
                    Sign in
                    <span className='text-base font-semibold'>Account</span>
                </span>
            </li>
            <li className='flex flex-row'>
                <Heart size="24" color="#070707" />
                <span className='text-sm font-normal flex flex-col gap-2 items-start'>
                Recorder
                    <span className='text-base font-semibold'>My items</span>
                </span>
            </li>
            <li className='flex flex-row'>
                <ShoppingCartIcon/>
                <span className='text-sm font-normal flex flex-col gap-2 items-start'>
                    Cart
                    <span className='text-base font-semibold'>$1,350</span>
                </span>
            </li>
        </ul>
    )
}
export default UserInfo
