import CategoryMobile from '@/components/categories/mobile/CategoryMobile'
import dynamic from 'next/dynamic'

export default function Category() {
    const HeaderMobileMinimal = dynamic(
        () =>
            import(
                '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'
            )
    )
    return (
        <>
            <HeaderMobileMinimal />
            <CategoryMobile />
        </>
    )
}
