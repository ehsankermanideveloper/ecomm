'use client'
import Image from '@/components/image'
import SearchInput from '@/components/SearchInput'
import { Link } from '@/navigation'
import useMegaCategories, {
    MenuTreeCategoriesItemType,
} from '@/queries/categories/useMegaCategories'
import { useEffect, useState } from 'react'

export default function CategoryMobile() {
    const [categoryId, setCategoryId] = useState<string>()
    const [category, setCategory] = useState<MenuTreeCategoriesItemType>()
    const { data } = useMegaCategories()

    useEffect(() => {
        if (categoryId && data?.result)
            setCategory(data?.result?.find((cat) => cat.id === categoryId))
    }, [categoryId, data?.result])

    const sidebar = (
        <div
            className="scroll-0 absolute start-0 top-full z-10 w-24 overflow-y-auto bg-[#f0f0f1]"
            style={{
                height: `calc(100vh - 185px)`,
            }}
        >
            {data?.result?.map((category, index) => (
                <button
                    key={category?.id}
                    onClick={() => setCategoryId(category?.id)}
                    onLoad={(e) => {
                        if (index === 0) e.currentTarget.click()
                    }}
                    className={`flex w-full flex-col items-center justify-center border-b border-grayscale-300 px-2 py-3 text-sm last:border-b-0 ${category?.id === categoryId ? 'bg-white text-error-500' : 'border-e'}`}
                >
                    <Image
                        src={category?.image?.link as string}
                        alt=""
                        className="aspect-square w-10"
                    />
                    {category?.name}
                </button>
            ))}
        </div>
    )

    const content = (
        <div className="relative flex-1 px-4 text-start">
            <div className="grid grid-cols-3 gap-6 py-3">
                {category?.children?.map((category) => (
                    <Link
                        // @ts-ignore
                        href={`/search/${category?.slug}`}
                        key={category?.id}
                        className="flex flex-col items-center justify-start gap-2 rounded-xl text-center text-sm text-grayscale-800 hover:text-primary-500"
                    >
                        <div className="rounded-full bg-grayscale-50 p-3">
                            <Image
                                src={category?.image?.link as string}
                                height={40}
                                width={40}
                                alt=""
                                className="aspect-square w-12"
                            />
                        </div>
                        {category?.name}
                    </Link>
                ))}
            </div>
        </div>
    )

    return (
        <div className="relative flex flex-col gap-4 pb-24 text-center">
            <div className="sticky top-0 z-10 pb-4">
                <SearchInput />
                {sidebar}
            </div>

            <div className="relative ms-24 flex flex-1 items-start">
                {content}
            </div>
        </div>
    )
}
