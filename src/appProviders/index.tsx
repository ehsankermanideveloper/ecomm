'use client'
import { Children } from '@/_types'
import store, { persistor } from '@/redux/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import 'animate.css'
import { Provider } from 'react-redux'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

import Modal from '@/components/modals/modal'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import ModalWriteReview from '@/components/modals/writeReview'
import { Suspense, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { PersistGate } from 'redux-persist/integration/react'
import Cookies from 'js-cookie'
import useLocale from '@/hooks/useLocale'

type Props = Children

export default function AppProviders({ children }: Props) {
    const locale = Cookies.get('NEXT_LOCALE')

    const { currentLocale } = useLocale()

    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: true,
                // refetchInterval: 5000,
                // staleTime: 60000,
            },
        },
    })

    useEffect(() => {
        console.log({ currentLocale: currentLocale.locale })
    }, [])

    return (
        <Suspense>
            <Provider store={store}>
                <style jsx>
                    {`
                        @import url('/fonts/DM_Sans/index.css');
                        @import url('/fonts/yekan/index.css');
                    `}
                </style>
                <PersistGate persistor={persistor}>
                    <QueryClientProvider client={queryClient}>
                        {children}
                        <ToastContainer />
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
                </PersistGate>
            </Provider>
        </Suspense>
    )
}
