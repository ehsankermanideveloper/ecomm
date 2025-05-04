'use client'
import { Link } from '@/navigation'
import useMenuCategories from '@/queries/categories/useMenuCategories'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'

interface indexProps {}

const MobileFeaturedCategories: FC<indexProps> = ({}) => {
    const t = useTranslations()
    const { data } = useMenuCategories()
    const menuItems = data?.result ?? []
    return (
        menuItems?.length > 0 && (
            <ul className="scroll-0 flex h-12 w-full flex-row items-center justify-start gap-4 overflow-auto bg-primary-50 px-4 text-sm font-normal text-grayscale-950">
                <li className="font-bold">
                    <Link href={'/'}>{t('categories')}</Link>
                </li>
                <li>
                    <div className="h-4 w-[0.125rem] bg-grayscale-950" />
                </li>
                {menuItems?.map((item) => (
                    <li key={item?.id}>
                        <Link
                            key={item?.name}
                            // @ts-expect-error
                            href={`/search/${item?.slug}`}
                            className="truncate"
                        >
                            {item?.name}
                        </Link>
                    </li>
                ))}
            </ul>
        )
    )
}
export default MobileFeaturedCategories
