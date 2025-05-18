'use client'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import { ArrowLeft2, ArrowRight2, HambergerMenu } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useRef, useState, type FC } from 'react'
import { useOnClickOutside } from 'usehooks-ts'
import ContainerPrimary from '../containers/primary'
import Image from '../image'
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog'

interface CategoryMenuProps {}

const CategoryMenu: FC<CategoryMenuProps> = ({}) => {
    const { locale } = useParams()
    const t = useTranslations()
    const dir = useDir()
    const { isDesktop } = useResponsive()
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const { data } = useMegaCategories(locale as string)
    const categories = data?.result || []
    const [activeCategory, setActiveCategory] = useState<{
        category: string
        subcategory: { name: string; id: string }
    }>()

    const subCategories = categories?.find(
        (cat) => cat?.id === activeCategory?.category
    )?.children
    const subSubCategories = subCategories?.find(
        (cat) => cat?.id === activeCategory?.subcategory?.id
    )?.children

    useEffect(() => {
        setActiveCategory({
            category: categories?.[0]?.id as string,
            subcategory: {
                id: categories?.[0]?.children?.[0]?.id as string,
                name: categories?.[0]?.children?.[0]?.name as string,
            },
        })
    }, [categories])

    useOnClickOutside(containerRef, () => {
        setIsOpen(false)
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

    return (
        <>
            {isDesktop && categories?.length > 0 && (
                <Dialog open={isOpen}>
                    <DialogTrigger
                        className="flex cursor-pointer items-center gap-2"
                        onClick={() => setIsOpen(true)}
                    >
                        <HambergerMenu className="h-6 w-6" />
                        {t('category')}
                    </DialogTrigger>
                    <DialogContent
                        dir={dir}
                        className="top-[7rem] w-screen max-w-full translate-y-0 rounded-none border-none bg-transparent shadow-none"
                    >
                        <ContainerPrimary>
                            <div
                                className="grid h-[28.5rem] w-[62rem] grid-cols-12 items-start rounded-2xl bg-white p-6"
                                ref={containerRef}
                            >
                                <ul className="col-span-3 overflow-y-auto border-e pe-6">
                                    {categories?.map((item) => (
                                        <li key={item?.id} className="w-full">
                                            <Button
                                                type="button"
                                                variant={'ghost'}
                                                className={cn(
                                                    'relative w-full justify-start gap-1 truncate',
                                                    activeCategory?.category ===
                                                        item?.id
                                                        ? 'bg-primary-600 text-white'
                                                        : ''
                                                )}
                                                onClick={() => {
                                                    setActiveCategory({
                                                        category:
                                                            item?.id as string,
                                                        subcategory: {
                                                            id: item
                                                                ?.children?.[0]
                                                                ?.id as string,
                                                            name: item
                                                                ?.children?.[0]
                                                                ?.name as string,
                                                        },
                                                    })
                                                }}
                                            >
                                                <Image
                                                    src={
                                                        item.icon
                                                            ?.link as string
                                                    }
                                                    alt=""
                                                    width={20}
                                                    height={20}
                                                />
                                                {item?.name} <ArrowIcon />
                                            </Button>
                                        </li>
                                    ))}
                                </ul>
                                <ul className="col-span-4 overflow-y-auto border-e px-6">
                                    {subCategories?.map((item) => (
                                        <li key={item?.id} className="w-full">
                                            <Button
                                                type="button"
                                                variant={'ghost'}
                                                className={cn(
                                                    'relative w-full justify-between rounded-none border-s-2 border-transparent hover:bg-transparent hover:text-primary-600',
                                                    activeCategory?.subcategory
                                                        ?.id === item?.id
                                                        ? 'border-primary-600 text-primary-600'
                                                        : ''
                                                )}
                                                onClick={() => {
                                                    setActiveCategory(
                                                        (prev) =>
                                                            prev && {
                                                                ...prev,
                                                                subcategory: {
                                                                    id: item?.id as string,
                                                                    name: item?.name as string,
                                                                },
                                                            }
                                                    )
                                                }}
                                            >
                                                {item?.name}
                                                <ArrowIcon />
                                            </Button>
                                        </li>
                                    ))}
                                </ul>
                                <div className="col-span-5 ps-6">
                                    <p className="mb-6 text-sm font-semibold">
                                        {activeCategory?.subcategory?.name}
                                    </p>
                                    <ul className="grid grid-cols-4 items-start gap-4 overflow-y-auto">
                                        {subSubCategories?.map((item) => (
                                            <li key={item?.id}>
                                                <Link
                                                    href={
                                                        `/search/${item?.slug}` as any
                                                    }
                                                    className={cn(
                                                        'flex flex-col items-center gap-2 text-sm'
                                                    )}
                                                    onClick={() =>
                                                        setIsOpen(false)
                                                    }
                                                >
                                                    <Image
                                                        src={
                                                            item?.image
                                                                ?.link as string
                                                        }
                                                        alt=""
                                                        width={80}
                                                        height={80}
                                                        className="rounded-full bg-grayscale-100"
                                                    />
                                                    {item?.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </ContainerPrimary>
                    </DialogContent>
                </Dialog>
            )}

            <style>{`
                #dialog-bg {
                    top: 8rem !important;
                    background-color: rgb(47 50 55 / 0.74);
                }
            `}</style>
        </>
    )
}
export default CategoryMenu
