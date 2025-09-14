'use client'
import { cn } from '@/lib/utils'
import { type FC, type ReactNode } from 'react'
import Footer from '../footer'
import Header from '../headers/header'
import useResponsive from '@/lib/useResponsive'
import { usePathname } from 'next/navigation'

interface MainLayoutProps {
    children: ReactNode
    className?: string
}

const MainLayout: FC<MainLayoutProps> = ({ children, className }) => {
    // useEffect(() => {
    //     if (
    //         typeof window !== 'undefined' &&
    //         process.env.NODE_ENV === 'production'
    //     ) {
    //         ;(function (
    //             c: any,
    //             l: any,
    //             a: any,
    //             r: any,
    //             i: any,
    //             t: any,
    //             y: any
    //         ) {
    //             c[a] =
    //                 c[a] ||
    //                 function () {
    //                     ;(c[a].q = c[a].q || []).push(arguments)
    //                 }
    //             t = l.createElement(r)
    //             t.async = true
    //             t.src = `https://www.clarity.ms/tag/${i}`
    //             y = l.getElementsByTagName(r)[0]
    //             y.parentNode?.insertBefore(t, y)
    //         })(
    //             window,
    //             document,
    //             'clarity',
    //             'script',
    //             'qkhubs47no',
    //             undefined,
    //             undefined
    //         )
    //     }
    // }, [])

    const pathName = usePathname()
    const { isDesktop } = useResponsive()
    const mobileMenuNotShowPages = ['product', 'dashboard', 'cart', 'checkout']
    const canShowMobileMenu =
        mobileMenuNotShowPages.filter((item) => pathName.includes(item))
            .length === 0

    return (
        <div
            className={cn(
                'flex min-h-screen w-full scroll-pb-10 flex-col justify-between',
                className
            )}
        >
            {isDesktop ? (
                <Header lg />
            ) : canShowMobileMenu ? (
                <Header mobile mobileMenu />
            ) : null}

            <div className="pb-24 lg:pb-0">{children}</div>
            <Footer />
        </div>
    )
}
export default MainLayout
