import { cn } from '@/lib/utils'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import { useEffect, useState, type FC } from 'react'
import KeyHandlerComponent from '../KeyHandlerComponent'
import ShowSubCategory from './ShowSubCategory'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface ShowCategoryProps {
    name: string
    url: string
    id: string
    children?: [] | MenuTreeCategoriesItemType[]
    onClose: () => void
}

const ShowCategory: FC<ShowCategoryProps> = ({
    children,
    id,
    name,
    url,
    onClose,
}) => {
    const [showCategorySelected, setShowCategorySelected] =
        useState<MenuTreeCategoriesItemType | null>(null)

    const { locale } = useParams()

    useEffect(() => {
        if (children?.[0]) setShowCategorySelected(children?.[0])
    }, [])

    const handelSelectCategory = (category: MenuTreeCategoriesItemType) => {
        setTimeout(() => {
            if (category.id !== showCategorySelected?.id)
                setShowCategorySelected(category)
        }, 100)
    }
    const isSelected = (id: string) => {
        return id === showCategorySelected?.id
    }

    const handlePrevious = () => {
        const index = children?.findIndex(
            (item: MenuTreeCategoriesItemType) =>
                item?.id === showCategorySelected?.id
        )
        if (index && children?.[index - 1])
            setShowCategorySelected(children?.[index - 1])
        else children?.[0] ? setShowCategorySelected(children?.[0]) : null
    }

    const handleNext = () => {
        const index = children?.findIndex(
            (item: MenuTreeCategoriesItemType) =>
                item?.id === showCategorySelected?.id
        )
        if (index && index >= 0 && children?.[index + 1])
            setShowCategorySelected(children?.[index + 1])
        else
            children
                ? setShowCategorySelected(children?.[children?.length - 1])
                : null
    }
    return (
        <div className="m-auto flex h-fit pb-10 max-w-[90rem] w-full flex-row justify-between overflow-x-auto rounded-2xl bg-white">
            <KeyHandlerComponent
                up={handlePrevious}
                down={handleNext}
                esc={onClose}
            />
            <div className="flex w-full flex-row justify-start">
                {/* <ul className="flex h-full min-w-[23.5rem] flex-col gap-1.5 overflow-auto bg-primary-600 ps-4 pt-8">
                    <li className="text-base font-bold text-base-white">
                        {name}
                    </li>
                    {children?.map((category) => (
                        <li
                            key={category?.id}
                            className={cn(
                                'rounded-s-[0.5rem] py-2 ps-4 text-sm font-normal text-[#f3f3f3]',
                                isSelected(category?.id as string) &&
                                    'bg-base-white text-base-black'
                            )}
                            onMouseEnter={() => handelSelectCategory(category)}
                        >
                            <Link
                                className="h-full w-full"
                                href={`/${locale}/search/${category?.slug}`}
                            >
                                {category.name}
                            </Link>
                        </li>
                    ))}
                </ul> */}

                <ul className="grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-10 w-full ps-6 pt-8">
                    {children?.map((subCategory) => (
                        <li key={subCategory?.id} className='col-span-1'>
                            <ShowSubCategory {...subCategory} />
                        </li>
                    ))}
                </ul>
            </div>
            {/* <div className="h-full w-[14.375rem] bg-[#f5f5f5]">
                <CategoryContent />
            </div> */}
        </div>
    )
}
export default ShowCategory
