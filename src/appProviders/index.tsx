'use client'
import { Children } from '@/_types'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Suspense } from 'react'

import StoreProvider from '@/app/StorProvider'
import Modal from '@/components/modal'
import ModalShareLinkSocial from '@/components/modal__shareLinkSocial'
import ModalWriteReview from '@/components/modal__writeReview'
import useLargeScreen from '@/hooks/useLargeScreen'

export default function AppProviders(props: Children) {
    const queryClient = new QueryClient()
    const largeScreen = useLargeScreen()

    return (
        <Suspense>
            <StoreProvider>
                <QueryClientProvider client={queryClient}>
                    {props.children}

                    <Modal
                        modalName="share-social"
                        component={<ModalShareLinkSocial />}
                    />
                    <Modal
                        modalName="write-review"
                        closeBack
                        className="lg:max-w-xl"
                        component={<ModalWriteReview />}
                    />
                    <ReactQueryDevtools initialIsOpen={false} />
                </QueryClientProvider>
            </StoreProvider>
        </Suspense>
    )
}
