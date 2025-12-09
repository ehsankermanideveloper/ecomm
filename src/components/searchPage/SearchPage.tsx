'use client'
import { Suspense } from 'react'
import Search from '.'
import ContainerPrimary from '../containers/primary'

export default function SearchPage() {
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
