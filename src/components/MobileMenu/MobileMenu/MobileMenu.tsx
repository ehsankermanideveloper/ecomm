import { showNameOfUser } from '@/lib/showNameOfUser'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useUserData } from '@/queries/user/getUserData'
import { HambergerMenu, ProfileCircle } from 'iconsax-react'
import type { FC } from 'react'
import LogoWithText from '../../logo/logoWithText'

interface MobileMenuProps {}

const MobileMenu: FC<MobileMenuProps> = ({}) => {
    const { userData } = useUserData()

    const user = () => {
        return (
            <span className="flex flex-row justify-start gap-1">
                <span className="truncate w-[10ch]">
                    {showNameOfUser(userData) ?? (
                        <Link href={'/auth'}>Sing in</Link>
                    )}
                </span>
                <ProfileCircle className="h-6 w-6 text-gray-950" />
            </span>
        )
    }

    return (
        <div className="flex flex-row items-center justify-between px-4">
            <LogoWithText />
            <div className="flex flex-row-reverse items-center justify-end gap-4">
                <button
                    className={cn(
                        'flex h-10 w-10 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                    )}
                >
                    <HambergerMenu className="h-6 w-6 text-gray-950" />
                </button>
                {user()}
            </div>
        </div>
    )
}
export default MobileMenu
