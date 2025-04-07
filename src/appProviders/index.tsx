'use client'
import { Children } from '@/_types'
import store, { persistor } from '@/redux/store'
import { keepPreviousData, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import 'animate.css'
import { Provider } from 'react-redux'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { PersistGate } from 'redux-persist/integration/react'
import { createContext, Dispatch, SetStateAction, useState } from 'react'
import { LoadScript } from '@react-google-maps/api'

export const dashboardCTX = createContext<ValueType | undefined>(undefined)
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string

type HeaderType = {
    title: string
    backUrl: string
}
type ValueType = {
    header?: HeaderType
    setHeader?: Dispatch<SetStateAction<HeaderType | undefined>>
}
type Props = Children

export default function AppProviders({ children }: Props) {
    const [header, setHeader] = useState<HeaderType>()

    const value: ValueType = { header, setHeader }
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                staleTime: 1000 * 60 * 10,
                placeholderData: keepPreviousData,
                refetchOnMount: false,
            },
        },
    })

    return (
        <Provider store={store}>
            <PersistGate persistor={persistor} loading={null}>
                <dashboardCTX.Provider value={value}>
                    <LoadScript
                        googleMapsApiKey={GOOGLE_MAPS_API_KEY}
                        libraries={['places']}
                    >
                        <QueryClientProvider client={queryClient}>
                            {children}
                            <ToastContainer position="top-center" />
                            <ReactQueryDevtools initialIsOpen={false} />
                        </QueryClientProvider>
                    </LoadScript>
                </dashboardCTX.Provider>
            </PersistGate>
        </Provider>
    )
}
