'use client'
import store, { persistor } from '@/redux/store'
import { LoadScript } from '@react-google-maps/api'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useEffect,
    useState,
} from 'react'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import { PersistGate } from 'redux-persist/integration/react'

import { Locale } from '@/i18n/routing'
import 'animate.css'
import Cookies from 'js-cookie'
import { useLocale } from 'next-intl'
import 'react-toastify/dist/ReactToastify.css'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import GetInitialData from './GetInitialData'
import Loading from '@/components/loading/Loading'

type HeaderType = {
    title: string
    backUrl?: string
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

    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        refetchOnReconnect:true,
                        refetchOnWindowFocus: true,
                        // staleTime: 1000 * 60 * 10,
                        refetchOnMount: true,
                    },
                },
            })
    )

    return (
        <Provider store={store}>
            <PersistGate persistor={persistor} loading={null}>
                <dashboardCTX.Provider value={value}>
                    {GOOGLE_MAPS_API_KEY&&false ? (
                        <LoadScript
                            googleMapsApiKey={GOOGLE_MAPS_API_KEY}
                            libraries={['places']}
                            loadingElement={<Loading />}
                        >
                            <QueryClientProvider client={queryClient}>
                                <GetInitialData />
                                {children}
                                <ToastContainer position="top-center" />
                                <ReactQueryDevtools initialIsOpen={false} />
                            </QueryClientProvider>
                        </LoadScript>
                    ) : (
                        <QueryClientProvider client={queryClient}>
                            <GetInitialData />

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
