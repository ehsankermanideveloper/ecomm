'use client'
import { Suspense, useEffect, type FC, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import Footer from '../footer'
import dynamic from 'next/dynamic'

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

    const Header = dynamic(() => import('@/components/headers/header'), {
        ssr: false,
    })

    console.log('mainLayout')
    return (
        <div
            className={cn(
                'flex min-h-screen w-full scroll-pb-10 flex-col justify-between',
                className
            )}
        >
           
                <Header lg />
          
            <div className="pb-24 lg:pb-0">{children}</div>
            <Footer />
        </div>
    )
}
export default MainLayout
