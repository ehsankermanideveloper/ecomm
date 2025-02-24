import useDir from '@/hooks/useDir'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import { HambergerMenu } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import {
    Menubar,
    MenubarContent,
    MenubarMenu,
    MenubarTrigger,
} from '../ui/menubar'
import ShowCategory from './ShowCategory'

interface CategoryMenuProps {}

const CategoryMenu: FC<CategoryMenuProps> = ({}) => {
    const t = useTranslations('header.megaMenu')
    const categoryData = useMegaCategories()
    const dir = useDir()

    const data = {
        name: t('all'),
        id: 'All-Categories',
        url: '',
        children: [],
    }

    return (
        <Menubar className="border-none bg-transparent" dir={dir}>
            <MenubarMenu>
                <MenubarTrigger className="cursor-pointer">
                    <div className="flex items-center gap-2">
                        <HambergerMenu className="h-6 w-6" />
                        {t('title')}
                    </div>
                </MenubarTrigger>
                <MenubarContent className="w-full max-w-[1440px] overflow-auto">
                    <ShowCategory
                        {...data}
                        children={categoryData?.data?.result || []}
                    />
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    )
}
export default CategoryMenu
