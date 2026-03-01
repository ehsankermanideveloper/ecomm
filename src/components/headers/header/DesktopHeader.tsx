import MegaMenu from '@/components/megaMenu'
import HeadUp from './HeadUp'

import { Locale } from '@/i18n/routing'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import { ArrowLeft2 } from 'iconsax-react'
import Image from '@/components/image'
import Link from 'next/link'
export default function DesktopHeader({
    locale,
    categoryTree,
}: {
    locale: Locale
    categoryTree: MenuTreeCategoriesItemType[]
}) {
    const MenuItem = ({
        categoryTree,
    }: {
        categoryTree: MenuTreeCategoriesItemType[]
    }) => {
        return categoryTree?.map((item) => {
            const name = item?.name ?? ''

            return (
                <>
                    <li key={item?.id} className="w-full pe-6">
                        <Link href={`/search/${item?.slug}`}>
                            <Image
                                unoptimized
                                src={item.icon?.link as string}
                                alt=""
                                width={20}
                                height={20}
                            />
                            <p>{name}</p>
                            {item?.children?.length ? <ArrowLeft2 /> : ''}
                        </Link>
                    </li>
                    {item?.children && (
                        <MenuItem categoryTree={item?.children} />
                    )}
                </>
            )
        })
    }

    const categories = (
        <nav className="main-nav">
            <ul className={'hidden'}>
                <MenuItem categoryTree={categoryTree} />
            </ul>
        </nav>
    )

    return (
        <>
            <div className="sticky top-0 z-50 hidden flex-col lg:flex">
                <HeadUp locale={locale} />
            </div>
            <div className="z-10 hidden flex-col lg:flex">
                {categories}
                <MegaMenu categoryTree={categoryTree} />
            </div>
        </>
    )
}
