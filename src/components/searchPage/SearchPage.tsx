'use client'
import dynamic from 'next/dynamic'
import ContainerPrimary from '../containers/primary'
import { Suspense } from 'react'

export default function SearchPage() {
    const Search = dynamic(() => import('.'))

    return (
        <Suspense>
            <ContainerPrimary className="relative flex flex-col px-0 lg:gap-8">
                <div className="px-4">
                    <Search />
                </div>
            </ContainerPrimary>
        </Suspense>
    )
}
