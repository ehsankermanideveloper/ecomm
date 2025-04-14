'use client'
import { AuthModal } from '@/components/auth/AuthModal'
import useParams from '@/components/auth/hooks/useParams'
import CustomModal from '@/components/modals/CustomModal'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { selectAuth } from '@/redux/auth/authSlice'
import { HambergerMenu, ProfileCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
import { shallowEqual, useSelector } from 'react-redux'
import LogoWithText from '../../logo/logoWithText'
import MenuList from './MenuList'

interface MobileMenuProps {
    className?: string
}

const MobileMenu: FC<MobileMenuProps> = ({ className }) => {
    const { clearParams } = useParams()
    const user = useSelector(selectAuth, shallowEqual)
    const userData = user?.user?.user
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const t = useTranslations()

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const userInfo = () => {
        return (
            <>
                <MenuList open={isOpen} onClose={toggleMenu} />
                <span className="max-w-[9ch] truncate">
                    {userData ? (
                        userData?.firstName || ''
                    ) : (
                        <CustomModal
                            trigger={
                                <Button className="text-grayscale-9500 flex flex-row items-center gap-2 bg-transparent ps-0 font-medium">
                                    <ProfileCircle size="1.5rem" />
                                    <span className="underline underline-offset-4">
                                        {t('sign-in')}
                                    </span>
                                </Button>
                            }
                            component={(props) => (
                                <AuthModal onClose={props.handleClose} />
                            )}
                            onClose={clearParams}
                            modalName=""
                            className="h-full w-full p-0 lg:h-fit lg:w-fit"
                        />
                    )}
                </span>
            </>
        )
    }

    return (
        <div
            className={cn(
                'sticky top-0 z-[60] flex flex-row items-center justify-between bg-white px-4',
                className
            )}
        >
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
