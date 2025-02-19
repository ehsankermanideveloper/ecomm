'use client'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { HambergerMenu, ProfileCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
import { shallowEqual, useSelector } from 'react-redux'
import LogoWithText from '../../logo/logoWithText'
import MenuList from './MenuList'

interface MobileMenuProps {}

const MobileMenu: FC<MobileMenuProps> = ({}) => {
    const user = useSelector(selectAuth,shallowEqual)
    const userData = user?.user?.user
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const userTranslate = useTranslations('header.user')

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const userInfo = () => {
        return (
            <>
                <MenuList open={isOpen}
                 onClose={toggleMenu}
                  />
                <span className="flex flex-row justify-start gap-1">
                    <span className="max-w-[8ch] truncate">
                        {userData ? (
                            userData?.email ?? userData?.phone
                        ) : (
                            <Link href={'/auth'}>{userTranslate('title')}</Link>
                        )}
                    </span>
                    <ProfileCircle className="h-6 w-6 text-gray-950" />
                </span>
            </>
        )
    }

    return (
        <div className="sticky top-0 z-[60] flex flex-row items-center justify-between bg-white px-4">
            <LogoWithText />
            <div className="flex flex-row-reverse items-center justify-end gap-4">
                <button
                    onClick={toggleMenu}
                    className={cn(
                        'flex h-10 w-10 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                    )}
                    title="Toggle menu"
                >
                    <HambergerMenu className="h-6 w-6 text-gray-950" />
                </button>
                {userInfo()}
            </div>
        </div>
    )
}
export default MobileMenu
