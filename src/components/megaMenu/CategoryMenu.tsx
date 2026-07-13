'use client'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { Link, useRouter } from '@/navigation'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import { ArrowLeft2, ArrowRight2, Category, HambergerMenu } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type FC } from 'react'
import { useOnClickOutside } from 'usehooks-ts'
import ContainerPrimary from '../containers/primary'
import Image from '../image'
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog'

/** Decode HTML entities (works in SSR where DOMParser is not available) */
function decodeHtmlEntities(html: string): string {
    if (!html) return html
    if (typeof globalThis.DOMParser !== 'undefined') {
        return (
            new DOMParser().parseFromString(html, 'text/html').documentElement
                .textContent ?? html
        )
    }
    return html
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
}

interface CategoryMenuProps {
    categoryTree: MenuTreeCategoriesItemType[]
}

const CategoryMenu: FC<CategoryMenuProps> = ({ categoryTree }) => {
    const router = useRouter()

    const t = useTranslations()
    const dir = useDir()
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const categories = categoryTree
    const [activeCategory, setActiveCategory] = useState<{
        category: string
        categorySlug: string
        categoryName: string
        subcategory: { name: string; id: string; slug: string } | undefined
    }>()

    const subCategories = categories?.find(
        (cat) => cat?.id === activeCategory?.category
    )?.children

    const subSubCategories = subCategories?.find(
        (cat) => cat?.id === activeCategory?.subcategory?.id
    )?.children

    const defaultSelect = () => {
        setActiveCategory({
            category: categories?.[0]?.id as string,
            categorySlug: categories?.[0]?.slug as string,
            categoryName: categories?.[0]?.name as string,
            subcategory: {
                id: categories?.[0]?.children?.[0]?.id as string,
                name: categories?.[0]?.children?.[0]?.name as string,
                slug: categories?.[0]?.children?.[0]?.slug as string,
            },
        })
    }

    useEffect(() => {
        if (categories?.length) defaultSelect()
    }, [categories])

    useOnClickOutside(containerRef, () => {
        setIsOpen(false)
        defaultSelect()
    })

    const ArrowIcon = () => (
        <div className="absolute end-4 z-10">
            {dir === 'ltr' ? (
                <ArrowRight2 size={16} />
            ) : (
                <ArrowLeft2 size={16} />
            )}
        </div>
    )

    const handleCategory = (item: MenuTreeCategoriesItemType) => {
        setActiveCategory({
            category: item?.id as string,
            categorySlug: item?.slug as string,
            categoryName: item?.name as string,
            subcategory: {
                id: item?.children?.[0]?.id as string,
                name: item?.children?.[0]?.name as string,
                slug: item?.children?.[0]?.slug as string,
            },
        })
    }
    const handleSubCategory = (item: MenuTreeCategoriesItemType) => {
        setActiveCategory(
            (prev) =>
                prev && {
                    ...prev,
                    subcategory: {
                        id: item?.id as string,
                        name: item?.name as string,
                        slug: item?.slug as string,
                    },
                }
        )
    }

    const isTouchDevice =
        typeof window !== 'undefined' &&
        ('ontouchstart' in window || navigator.maxTouchPoints > 0)

    const handleClick = (slug?: string) => {
        router.push(`/search/${slug}` as any)
        setIsOpen(false)
    }

    return (
        <>
            {categories?.length > 0 && (
                <Dialog open={isOpen}>
                    <DialogTrigger
                        className="flex cursor-pointer items-center gap-2"
                        onClick={() => setIsOpen(true)}
                    >
                        <HambergerMenu className="h-6 w-6" />
                        {t('category')}
                    </DialogTrigger>
                    <DialogContent
                        aria-describedby={t('category')}
                        dir={dir}
                        className="top-[7rem] m-0 w-screen max-w-none translate-y-0 rounded-none border-none bg-transparent shadow-none [&_button.absolute]:hidden"
                    >
                        <ContainerPrimary className="flex">
                            <div
                                className="flex h-[38rem] max-w-full items-start overflow-hidden rounded-2xl bg-white p-6 pe-0"
                                ref={containerRef}
                            >
                                <ul
                                    className={cn(
                                        'h-full w-[300px] overflow-y-auto lg:w-[300px] xl:w-[400px]',
                                        subCategories?.length ? 'border-e' : ''
                                    )}
                                >
                                    {categories?.map((item) => {
                                        const name = decodeHtmlEntities(
                                            item?.name ?? ''
                                        )
                                        return (
                                            <li
                                                key={item?.id}
                                                className="w-full pe-6"
                                            >
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    className={cn(
                                                        'relative w-full justify-start gap-1 truncate hover:bg-primary-600 hover:text-white',
                                                        activeCategory?.category ===
                                                            item?.id
                                                            ? 'bg-primary-600 text-white'
                                                            : ''
                                                    )}
                                                    onClick={() => {
                                                        isTouchDevice
                                                            ? handleCategory(
                                                                  item
                                                              )
                                                            : handleClick(
                                                                  item?.slug
                                                              )
                                                    }}
                                                    onMouseEnter={() => {
                                                        handleCategory(item)
                                                    }}
                                                >
                                                    <Image
                                                        loading="lazy"
                                                        className={
                                                            activeCategory?.category ===
                                                            item?.id
                                                                ? 'invert'
                                                                : ''
                                                        }
                                                        unoptimized
                                                        src={
                                                            item.icon
                                                                ?.link as string
                                                        }
                                                        alt=""
                                                        width={20}
                                                        height={20}
                                                    />
                                                    <p>{name}</p>
                                                    {item?.children?.length ? (
                                                        <ArrowIcon />
                                                    ) : (
                                                        ''
                                                    )}
                                                </Button>
                                            </li>
                                        )
                                    })}
                                </ul>

                                {subCategories?.length ? (
                                    <ul className="h-full w-[300px] overflow-y-auto border-e px-6 pb-6 lg:w-[300px] xl:w-[380px]">
                                        <li className="w-full">
                                            <Link
                                                //@ts-expect-error
                                                href={`/search/${activeCategory?.categorySlug}`}
                                                className="flex flex-row items-center justify-between pe-4 text-primary-600 underline"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {t('all-products', {
                                                    name:
                                                        activeCategory?.categoryName ??
                                                        '',
                                                })}

                                                <ArrowLeft2 size={20} />
                                            </Link>
                                        </li>
                                        {subCategories?.map((item) => {
                                            const name = decodeHtmlEntities(
                                                item?.name ?? ''
                                            )

                                            return (
                                                <li
                                                    key={item?.id}
                                                    className="w-full"
                                                >
                                                    <Button
                                                        type="button"
                                                        variant={'ghost'}
                                                        className={cn(
                                                            'relative w-full justify-between rounded-none border-s-2 border-transparent hover:bg-transparent hover:text-primary-600',
                                                            subSubCategories?.length &&
                                                                activeCategory
                                                                    ?.subcategory
                                                                    ?.id ===
                                                                    item?.id
                                                                ? 'border-primary-600 text-primary-600'
                                                                : ''
                                                        )}
                                                        onMouseEnter={() => {
                                                            handleSubCategory(
                                                                item
                                                            )
                                                        }}
                                                        onClick={() => {
                                                            isTouchDevice
                                                                ? handleSubCategory(
                                                                      item
                                                                  )
                                                                : handleClick(
                                                                      item?.slug
                                                                  )
                                                        }}
                                                    >
                                                        {name}
                                                        {item?.children
                                                            ?.length ? (
                                                            <ArrowIcon />
                                                        ) : (
                                                            ''
                                                        )}
                                                    </Button>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                ) : (
                                    ''
                                )}

                                {subSubCategories?.length ? (
                                    <div className="h-full w-[300px] overflow-y-auto px-6 lg:w-[350px] xl:w-[500px]">
                                        <p className="mb-6 text-sm font-semibold">
                                            {decodeHtmlEntities(
                                                activeCategory?.subcategory
                                                    ?.name ?? ''
                                            )}
                                        </p>
                                        <ul className="grid grid-cols-4 items-start gap-4">
                                            <li
                                                key={
                                                    activeCategory?.subcategory
                                                        ?.id + 'main'
                                                }
                                            >
                                                <Link
                                                    href={{
                                                        pathname: `/search/[slug]`,
                                                        params: {
                                                            slug: activeCategory
                                                                ?.subcategory
                                                                ?.slug!,
                                                        },
                                                    }}
                                                    onClick={() =>
                                                        setIsOpen(false)
                                                    }
                                                    className="flex flex-col items-center justify-start gap-2 rounded-xl text-center text-sm text-grayscale-800 hover:text-primary-500"
                                                >
                                                    <div className="rounded-full bg-grayscale-50 p-6 text-grayscale-950">
                                                        <Category size="32" />
                                                    </div>
                                                    {t('all-products', {
                                                        name:
                                                            activeCategory
                                                                ?.subcategory
                                                                ?.name ?? '',
                                                    })}
                                                </Link>
                                            </li>
                                            {subSubCategories?.map((item) => {
                                                const name = decodeHtmlEntities(
                                                    item?.name ?? ''
                                                )
                                                return (
                                                    <li key={item?.id}>
                                                        <button
                                                            className={cn(
                                                                'flex flex-col items-center gap-2 text-sm'
                                                            )}
                                                            onClick={() =>
                                                                handleClick(
                                                                    item?.slug
                                                                )
                                                            }
                                                        >
                                                            <Image
                                                                loading="lazy"
                                                                unoptimized
                                                                src={
                                                                    item?.image
                                                                        ?.link as string
                                                                }
                                                                alt=""
                                                                width={80}
                                                                height={80}
                                                                className="rounded-full bg-grayscale-100"
                                                            />
                                                            {name}
                                                        </button>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </div>
                                ) : (
                                    ''
                                )}
                            </div>
                            <style>{`
                                #dialog-bg {                                
                                overflow:scroll;
                                    top: 8rem !important;
                                    background-color: rgb(47 50 55 / 0.74);
                                }
                            `}</style>
                        </ContainerPrimary>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}
export default CategoryMenu
