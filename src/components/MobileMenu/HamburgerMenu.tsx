'use client'
import { useState, type FC } from 'react'
import MenuList from './MobileMenu/MenuList'
import { HambergerMenu } from 'iconsax-react'
import { cn } from '@/lib/utils'

interface HamburgerMenuProps {}

const HamburgerMenu: FC<HamburgerMenuProps> = ({}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }
    return (
        <>
            {isOpen && <MenuList open={isOpen} onClose={toggleMenu} />}

            <button
                onClick={toggleMenu}
                className={cn(
                    'flex h-10 w-10 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                )}
                title="Toggle menu"
            >
                <HambergerMenu className="h-6 w-6 text-gray-950" />
            </button>
        </>
    )
}
export default HamburgerMenu
