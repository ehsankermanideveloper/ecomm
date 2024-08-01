'use client'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import 'animate.css'
import { Children } from '@/_types'
import store from '@/redux/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Provider } from 'react-redux'

import Modal from '@/components/modal'
import ModalShareLinkSocial from '@/components/modal__shareLinkSocial'
import ModalWriteReview from '@/components/modal__writeReview'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function AppProviders(props: Children) {
    const pathname = window.location.origin

    const [devtool, setDevtool] = useState(false)

    useEffect(() => {
        if (typeof window !== undefined) {
            window.location.origin === process.env.NEXT_PUBLIC_SITE_URL &&
                setDevtool(true)
        }
    }, [devtool])

    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: true,
                // refetchInterval: 5000,
                staleTime: 60000,
            },
        },
    })

    return (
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
                {devtool && <ReactQueryDevtools initialIsOpen={false} />}
            </QueryClientProvider>
        </Provider>
    )
}
