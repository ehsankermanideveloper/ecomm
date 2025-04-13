'use client'
import {
    ReactNode,
    createContext,
    Dispatch,
    SetStateAction,
    useState,
    useEffect,
} from 'react'
import store, { persistor } from '@/redux/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { ToastContainer } from 'react-toastify'
import { LoadScript } from '@react-google-maps/api'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import 'animate.css'
import 'react-toastify/dist/ReactToastify.css'
import { useLocale } from 'next-intl'
import Cookies from 'js-cookie'
import { Locale, routing } from '@/i18n/routing'

type HeaderType = {
    title: string
    backUrl: string
}

type ValueType = {
    header?: HeaderType
    setHeader?: Dispatch<SetStateAction<HeaderType | undefined>>
}

export const dashboardCTX = createContext<ValueType | undefined>(undefined)
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP ?? ''

type Props = { children: ReactNode }

export default function AppProviders({ children }: Props) {
    const locale = useLocale() as Locale

    useEffect(() => {
        if (locale) Cookies.set('NEXT_LOCALE', locale)
    }, [locale])

    const [header, setHeader] = useState<HeaderType | undefined>()
    const value: ValueType = { header, setHeader }

    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                staleTime: 1000 * 60 * 10,
                refetchOnMount: false,
            },
        },
    })

    return (
        <Provider store={store}>
            <PersistGate persistor={persistor} loading={null}>
                <dashboardCTX.Provider value={value}>
                    {GOOGLE_MAPS_API_KEY ? (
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
                    ) : (
                        <QueryClientProvider client={queryClient}>
                            {children}
                            <ToastContainer position="top-center" />
                            <ReactQueryDevtools initialIsOpen={false} />
                        </QueryClientProvider>
                    )}
                </dashboardCTX.Provider>
            </PersistGate>
        </Provider>
    )
}
