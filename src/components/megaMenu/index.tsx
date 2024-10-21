'use client'

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import useMenuCategories from '@/queries/categories/useMenuCategories'
import { HambergerMenu } from 'iconsax-react'
import * as React from 'react'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'
import ShowCategory from './ShowCategory'
import ShowLocation from './ShowLocation'

const data = {
    name: 'All Categories',
    id: 'All-Categories',
    url: '',
    children: [],
}

export function MegaMenu() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false)
    const menuRef = React.useRef<HTMLDivElement>(null)
    const categoryData = useMegaCategories()
    const { data: menuData } = useMenuCategories()

    const handleOutsideClick = (event: MouseEvent) => {
        // Close the menu if the user clicks outside of the menu
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target as Node)
        ) {
            setIsMenuOpen(false)
        }
    }

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev)
    }

    React.useEffect(() => {
        document.addEventListener('click', handleOutsideClick)

        return () => {
            document.removeEventListener('click', handleOutsideClick)
        }
    }, [])

    React.useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }

        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [isMenuOpen])

    return (
        <div className="z-[21] w-full bg-[#F5F5F5] py-2">
            {isMenuOpen && (
                <div
                    onClick={(e) => {
                        toggleMenu()
                    }}
                    className="absolute left-0 right-0 top-44 h-[150%] w-full overflow-hidden rounded-lg bg-black/20 p-0 pt-2"
                >
                    <ShowCategory
                        {...data}
                        onClose={toggleMenu}
                        children={categoryData?.data?.result}
                    />
                </div>
            )}
            <ContainerPrimary className="flex flex-row items-center justify-between text-base">
                <NavigationMenu className="bg-transparent">
                    <NavigationMenuList>
                        <NavigationMenuItem className="relative bg-transparent">
                            <div ref={menuRef}>
                                <NavigationMenuTrigger
                                    className="bg-transparent pl-0"
                                    onClick={toggleMenu}
                                >
                                    <HambergerMenu className="h-6 w-6" />{' '}
                                    Category
                                </NavigationMenuTrigger>
                            </div>
                        </NavigationMenuItem>
                        {menuData?.result?.map((item) => (
                            <NavigationMenuItem key={item.slug}>
                                <Link href={`/search/${item.slug}`} passHref>
                                    <NavigationMenuLink
                                        className={cn(
                                            navigationMenuTriggerStyle(),
                                            'bg-transparent'
                                        )}
                                    >
                                        {item.name}
                                    </NavigationMenuLink>
                                </Link>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
                {false && (
                    <NavigationMenu className="pointer-events-none opacity-30">
                        <NavigationMenuList>
                            {['Sell', 'Gift Cards'].map((item) => (
                                <NavigationMenuItem key={item}>
                                    <Link href="/" passHref>
                                        <NavigationMenuLink
                                            className={cn(
                                                navigationMenuTriggerStyle(),
                                                'bg-transparent'
                                            )}
                                        >
                                            {item}
                                        </NavigationMenuLink>
                                    </Link>
                                </NavigationMenuItem>
                            ))}
                            <NavigationMenuItem>
                                <ShowLocation />
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <SelectLanguage />
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                )}
            </ContainerPrimary>
        </div>
    )
}
