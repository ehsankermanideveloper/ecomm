'use client'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React from 'react'
import { Children } from '@/_types'
import store from '@/redux/store'
import { Provider } from 'react-redux'
import { ClerkProvider } from '@clerk/nextjs'

export default function AppProviders(props: Children) {
    const queryClient = new QueryClient()

    return (
        <ClerkProvider>
            <Provider store={store}>
                <QueryClientProvider client={queryClient}>
                    {props.children}
                    <ReactQueryDevtools initialIsOpen={false} />
                </QueryClientProvider>
            </Provider>
        </ClerkProvider>
    )
}
