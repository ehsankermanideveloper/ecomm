import { cn } from '@/lib/utils'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import { useEffect, useState, type FC } from 'react'
import KeyHandlerComponent from '../KeyHandlerComponent'
import ShowSubCategory from './ShowSubCategory'

interface ShowCategoryProps {
    name: string
    url: string
    id: string
    children: [] | MenuTreeCategoriesItemType[]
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
        useState<MenuTreeCategoriesItemType>(null)

    useEffect(() => {
        console.log({ showCategorySelected })
    }, [showCategorySelected])

    useEffect(() => {
        setShowCategorySelected(children?.[0])
    }, [])

    const handelSelectCategory = (category) => {
        setTimeout(() => {
            if (category.id !== showCategorySelected?.id)
                setShowCategorySelected(category)
        }, 100)
    }
    const isSelected = (id: string) => {
        return id === showCategorySelected?.id
    }

    const handlePrevious = () => {
        const index = children.findIndex(
            (item: MenuTreeCategoriesItemType) =>
                item?.id === showCategorySelected?.id
        )
        if (index && children?.[index - 1])
            setShowCategorySelected(children?.[index - 1])
        else setShowCategorySelected(children?.[0])
    }

    const handleNext = () => {
        const index = children.findIndex(
            (item: MenuTreeCategoriesItemType) =>
                item?.id === showCategorySelected?.id
        )
        if (index >= 0 && children?.[index + 1])
            setShowCategorySelected(children?.[index + 1])
        else setShowCategorySelected(children?.[children.length - 1])
    }
    return (
        <div className="m-auto flex h-[calc(100vh-250px)] w-[90rem] flex-row justify-between overflow-x-auto rounded-2xl bg-white">
            <KeyHandlerComponent
                up={handlePrevious}
                down={handleNext}
                esc={onClose}
            />
            <div className="flex w-full flex-row justify-start">
                <ul className="flex h-full min-w-[23.5rem] flex-col gap-1.5 overflow-auto bg-primary-600 pl-2 pt-8">
                    <li className="text-base font-bold text-[#fff]">{name}</li>
                    {children?.map((category) => (
                        <li
                            key={category?.id}
                            className={cn(
                                'rounded-l-[0.5rem] py-2 pl-4 text-sm font-normal text-[#f3f3f3]',
                                isSelected(category?.id) &&
                                    'bg-[#fff] text-[#000]'
                            )}
                            onMouseEnter={() => handelSelectCategory(category)}
                        >
                            {/* <Link
                                href={`/category/${category?.slug}`}
                                onClick={() => onclose}
                            > */}
                            {category.name}
                            {/* </Link> */}
                        </li>
                    ))}
                </ul>

                <ul className="flex w-full flex-col flex-wrap gap-4 pl-6 pt-8">
                    {showCategorySelected?.children.map((subCategory) => (
                        <li key={subCategory?.id}>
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
