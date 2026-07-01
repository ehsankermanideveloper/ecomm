'use client'

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
} from '@/components/ui/navigation-menu'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import useFeaturedCategories from '@/queries/categories/useMenuCategories'
import * as React from 'react'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'
import CategoryMenu from './CategoryMenu'
import { ShowLocation } from '@/feature/customerCity'
import { useTranslations } from 'next-intl'

export default function MegaMenu({
    categoryTree,
}: {
    categoryTree: MenuTreeCategoriesItemType[]
}) {
    const t = useTranslations()
    const [isMenuOpen, setIsMenuOpen] = React.useState(false)
    const menuRef = React.useRef<HTMLDivElement>(null)
    const { data: menuData } = useFeaturedCategories()

    const categories = menuData?.result ?? []

    const handleOutsideClick = (event: MouseEvent) => {
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target as Node)
        ) {
            setIsMenuOpen(false)
        }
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

    const dir = useDir()

    return (
        <div className="z-[20] w-full bg-[#F5F5F5]">
            <ContainerPrimary className="flex flex-row items-center justify-between gap-4 text-base">
                <NavigationMenu
                    aria-label={t('categories')}
                    className="bg-transparent"
                >
                    <NavigationMenuList
                        dir={dir}
                        className="flex flex-row justify-start gap-6"
                    >
                        <NavigationMenuItem>
                            <CategoryMenu categoryTree={categoryTree} />
                        </NavigationMenuItem>
                        {categories?.length > 0 &&
                            categories?.map((item) => {
                                const name = new DOMParser().parseFromString(
                                    item?.name ?? '',
                                    'text/html'
                                ).documentElement.textContent
                                return (
                                    <NavigationMenuItem
                                        key={item.slug}
                                        className={cn(
                                            // navigationMenuTriggerStyle(),
                                            'rounded-none py-0 text-center text-grayscale-900'
                                        )}
                                    >
                                        <Link
                                            className={cn('bg-transparent')}
                                            // @ts-expect-error
                                            href={`/search/${item.slug}`}
                                        >
                                            {name}
                                        </Link>
                                    </NavigationMenuItem>
                                )
                            })}
                    </NavigationMenuList>
                </NavigationMenu>

                <NavigationMenu aria-label={t('secondary-navigation')}>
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

                        <NavigationMenuItem>
                            <SelectLanguage variant="secondary" />
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <ShowLocation />
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <a
                                target="_blank"
                                href={'https://4sough.com/l/helpdesk/'}
                            >
                                {t('help-center')}
                            </a>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </ContainerPrimary>
        </div>
    )
}
