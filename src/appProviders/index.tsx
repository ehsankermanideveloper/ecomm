'use client'

import 'animate.css'
import 'react-toastify/dist/ReactToastify.css'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import { Provider } from 'react-redux'
import { Locale } from '@/i18n/routing'
import Cookies from 'js-cookie'
import { useLocale } from 'next-intl'
import { CustomerCityDetector } from '@/feature/customerCity'
import GetInitialData from './GetInitialData'
import ReactToastifyProvider from './ReactToastifyProvider'
import AppDownloadBanner from './ShowSuggestInstallApp'
import store from '@/redux/store'
import Script from 'next/script'
import PostHogProvider from './PostHogProvider'
import PostHogIdentify from './PostHogIdentify'

type HeaderType = {
    title: string | ReactNode
    backUrl?: string
}

type ValueType = {
    header?: HeaderType
    setHeader?: Dispatch<SetStateAction<HeaderType | undefined>>
}

export const dashboardCTX = createContext<ValueType | undefined>(undefined)

type Props = { children: ReactNode }

export default function AppProviders({ children }: Props) {
    const locale = useLocale() as Locale
    const storeRef = useRef(store)

    useEffect(() => {
        if (locale) Cookies.set('NEXT_LOCALE', locale)
    }, [locale])

    const [header, setHeader] = useState<HeaderType | undefined>()
    const value: ValueType = useMemo(() => ({ header, setHeader }), [header])

    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        refetchOnReconnect: true,
                        refetchOnWindowFocus: true,
                        staleTime: 1000 * 60 * 10,
                        refetchOnMount: false,
                    },
                },
            })
    )

    return (
        <PostHogProvider>
            <Provider store={storeRef.current}>
                {/* {process.env.NEXT_PUBLIC_CLARITY_CODE && (
                <Script id="microsoft-clarity" strategy="afterInteractive">
                {`
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                    })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_CODE}");
                    `}
                    </Script>
                    )} */}
                <dashboardCTX.Provider value={value}>
                    <QueryClientProvider client={queryClient}>
                        <PostHogIdentify />
                        <GetInitialData />
                        <CustomerCityDetector onlyIfMissing={true} />
                        <AppDownloadBanner />
                        {children}
                        <ReactToastifyProvider />
                        <ReactQueryDevtools initialIsOpen={false} />
                    </QueryClientProvider>
                </dashboardCTX.Provider>
            </Provider>
        </PostHogProvider>
    )
}
