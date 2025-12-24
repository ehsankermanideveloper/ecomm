'use client'
import dynamic from 'next/dynamic'
import { Suspense, useEffect, type FC, type ReactNode } from 'react'
import Footer from '../footer'

interface MainLayoutProps {
    children: ReactNode
    className?: string
}

const MainLayout: FC<MainLayoutProps> = ({ children, className }) => {
    const Header = dynamic(() => import('@/components/headers/header'), {
        ssr: false,
    })
    useEffect(() => {
        if (
            typeof window !== 'undefined' &&
            process.env.NEXT_PUBLIC_CLARITY_CODE
        ) {
            ;(function (
                c: any,
                l: any,
                a: any,
                r: any,
                i: any,
                t: any,
                y: any
            ) {
                c[a] =
                    c[a] ||
                    function () {
                        ;(c[a].q = c[a].q || []).push(arguments)
                    }
                t = l.createElement(r)
                t.async = true
                t.src = `https://www.clarity.ms/tag/${i}`
                y = l.getElementsByTagName(r)[0]
                y.parentNode?.insertBefore(t, y)
            })(
                window,
                document,
                'clarity',
                'script',
                process.env.NEXT_PUBLIC_CLARITY_CODE,
                undefined,
                undefined
            )
        }
    }, [])

    return (
        <div className={`relative ${className}`}>
            <Suspense fallback={<div>loading....</div>}>
                <Header />
            </Suspense>

             <div className="lg:min-h-screen pb-20 lg:pb-0">{children}</div>
            <Footer />
        </div>
    )
}
export default MainLayout
