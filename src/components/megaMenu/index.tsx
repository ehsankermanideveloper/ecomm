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
import useMegaCategories from '@/queries/categories/useMegaCategories'
import useMenuCategories from '@/queries/categories/useMenuCategories'
import { HambergerMenu } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import * as React from 'react'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'
import ShowCategory from './ShowCategory'
import { Link } from '@/navigation'

export function MegaMenu() {
    const { locale } = useParams()
    const t = useTranslations('header.megaMenu')

    const [isMenuOpen, setIsMenuOpen] = React.useState(false)
    const menuRef = React.useRef<HTMLDivElement>(null)
    const categoryData = useMegaCategories()
    const { data: menuData } = useMenuCategories()

    const data = {
        name: t('all'),
        id: 'All-Categories',
        url: '',
        children: [],
    }

    const handleOutsideClick = (event: MouseEvent) => {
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

    const dir = locale === 'fa' || locale === 'da' ? 'rtl' : 'ltr'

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
                        children={categoryData?.data?.result || []}
                    />
                </div>
            )}
            <ContainerPrimary className="flex items-center justify-between text-base">
                <NavigationMenu className="bg-transparent">
                    <NavigationMenuList dir={dir}>
                        <NavigationMenuItem className="relative bg-transparent">
                            <NavigationMenuTrigger
                                onClick={toggleMenu}
                                className="bg-transparent ps-0"
                            >
                                <div
                                    className="flex items-center gap-2"
                                    ref={menuRef}
                                >
                                    <HambergerMenu className="h-6 w-6" />
                                    {t('title')}
                                </div>
                            </NavigationMenuTrigger>
                        </NavigationMenuItem>
                        {menuData?.result?.map((item) => (
                            <NavigationMenuItem key={item.slug}>
                                <Link
                                    className={cn(
                                        navigationMenuTriggerStyle(),
                                        'bg-transparent'
                                    )}
                                    // @ts-expect-error
                                    href={`/search/${item.slug}`}
                                >
                                    {item.name}
                                </Link>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>

                <NavigationMenu>
                    <NavigationMenuList>
                        {/* {['Sell', 'Gift Cards'].map((item) => (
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
                            ))} */}
                        {/* <NavigationMenuItem>
                                <ShowLocation />
                            </NavigationMenuItem> */}
                        <NavigationMenuItem>
                            <SelectLanguage />
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </ContainerPrimary>
        </div>
    )
}
