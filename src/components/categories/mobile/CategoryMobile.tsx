'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import dynamic from 'next/dynamic'
import React, { useEffect } from 'react'

export default function CategoryMobile() {
    const { isDesktop } = useResponsive()
    const Header = dynamic(() => import('@/components/headers/header'))
    const { data } = useMegaCategories()

    useEffect(() => {
        if (data?.result) console.log({ categories: data?.result })
    }, [data])

    return (
        !isDesktop && (
            <ContainerPrimary className="flex flex-col gap-4 px-6 pb-24 text-center">
                <Header mobile />
            </ContainerPrimary>
        )
    )
}
