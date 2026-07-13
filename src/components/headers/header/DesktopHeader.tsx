import MegaMenu from '@/components/megaMenu'
import HeadUp from './HeadUp'

import { Locale } from '@/i18n/routing'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import { ArrowLeft2 } from 'iconsax-react'
import Image from '@/components/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
export default async function DesktopHeader({
    locale,
    categoryTree,
}: {
    locale: Locale
    categoryTree: MenuTreeCategoriesItemType[]
}) {
    const t = await getTranslations({ locale })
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
                   loading="lazy"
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
        <nav className="main-nav" aria-label={t('main-navigation')}>
            <ul className={'hidden'}>
                <MenuItem categoryTree={categoryTree} />
            </ul>
        </nav>
    )

    return (
        <div className="sticky top-0 z-50 hidden flex-col lg:flex">
            <HeadUp locale={locale} />
            <section className="z-40 flex flex-col">
                {categories}
                <MegaMenu categoryTree={categoryTree} />
            </section>
        </div>
    )
}
