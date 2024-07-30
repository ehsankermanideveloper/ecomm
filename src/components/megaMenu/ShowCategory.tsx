import { useEffect, useState, type FC } from 'react'
import ShowSubCategory, { SubCategoryItem } from './ShowSubCategory'
import { Link } from '@/navigation'
import { cn } from '@/lib/utils'
import CategoryContent from './CategoryContent'

interface ShowCategoryProps {
    name: string
    url: string
    id: string
    children: [] | SubCategoryItem[]
}

const ShowCategory: FC<ShowCategoryProps> = ({ children, id, name, url }) => {
    const [showCategorySelected, setShowCategorySelected] =
        useState<SubCategoryItem>(null)

    const handelSelectCategory = (category) => {
        setTimeout(() => {
            if (category.id !== showCategorySelected?.id)
                setShowCategorySelected(category)
        }, 100)
    }
    const isSelected = (id: string) => {
        return id === showCategorySelected?.id
    }

    console.log({children})

    return (
        <div className="m-auto flex h-[calc(100vh-100px)] w-[1440px] flex-row justify-between overflow-hidden overflow-x-auto rounded-2xl bg-white">
            <div className="flex flex-row justify-start">
                <ul className="flex h-full min-w-[256px] flex-col gap-[6px] overflow-auto bg-[#3570DB] pl-2 pt-8">
                    <li className="text-base font-bold text-[#fff]">{name}</li>
                    {children?.map((category) => (
                        <li
                            key={category?.id}
                            className={cn(
                                'rounded-l-[8px] py-2 pl-4 text-sm font-normal text-[#f3f3f3]',
                                isSelected(category?.id) &&
                                    'bg-[#fff] text-[#000]'
                            )}
                            onMouseEnter={() => handelSelectCategory(category)}
                        >
                            <Link href={`/category/${category?.slug}`}>
                                {category.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                <ul className="flex w-fit flex-col flex-wrap gap-4 pl-6 pt-8">
                    {showCategorySelected?.children.map((subCategory) => (
                        <li key={subCategory?.id}>
                            <ShowSubCategory {...subCategory} />
                        </li>
                    ))}
                </ul>
            </div>
            <div className="h-full w-[230px] bg-[#f5f5f5]">
                <CategoryContent />
            </div>
        </div>
    )
}
export default ShowCategory
