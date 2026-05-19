'use client'
import ContainerPrimary from '@/components/containers/primary'
import { Suspense } from 'react'
import BrandPage from '.'

export default function SearchPage({ title }: { title: string }) {
    return (
        <Suspense>
            <ContainerPrimary className="relative flex flex-col px-0 lg:gap-8">
                <div className="px-4">
                    <BrandPage title={title} />
                </div>
            </ContainerPrimary>
        </Suspense>
    )
}
