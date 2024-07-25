'use client'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React, { Suspense } from 'react'
import { Children } from '@/_types'
import store from '@/redux/store'
import { Provider } from 'react-redux'

import Modal from '@/components/modal'
import ModalShareLinkSocial from '@/components/modal__shareLinkSocial'
import ModalWriteReview from '@/components/modal__writeReview'
import useLargeScreen from '@/hooks/useLargeScreen'
import { AuthProvider } from '@/context/AuthContext'

export default function AppProviders(props: Children) {
    const queryClient = new QueryClient()
    const largeScreen = useLargeScreen()

    return (
        <Suspense>
            <AuthProvider>
                <Provider store={store}>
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
                </Provider>
            </AuthProvider>
        </Suspense>
    )
}
