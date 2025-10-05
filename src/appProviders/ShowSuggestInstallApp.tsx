'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import useSupport from '@/queries/settings/useSupport'


/** Storage keys + cadence */
const STORAGE_NEXT_AT = 'appDownloadBannerNextAt' // ms timestamp when we can show again
const STORAGE_DISMISSED_AT = 'appDownloadBannerDismissedAt' // last dismiss time (debug/telemetry)
const SHOW_EVERY_MS = 60 * 60 * 1000 // 1 hour

function isClient() {
    return typeof window !== 'undefined'
}
function getUA() {
    if (!isClient()) return ''
    return (
        navigator.userAgent ||
        (navigator as any).vendor ||
        (window as any).opera ||
        ''
    )
}
function isMobile(): boolean {
    const ua = getUA()
    return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(ua)
}
function isWebView(): boolean {
    const ua = getUA()
    const isIOSWV = /iPhone|iPod|iPad/.test(ua) && !/Safari/.test(ua)
    const isAndroidWV =
        /\bwv\b/.test(ua) ||
        (/Android/.test(ua) && /Version\/[\d.]+/.test(ua) && !/Chrome/.test(ua))
    return isIOSWV || isAndroidWV
}
function isStandalonePWA(): boolean {
    if (!isClient()) return false
   
    // @ts-ignore
    if (window.navigator.standalone) return true
    
    return window.matchMedia?.('(display-mode: standalone)').matches ?? false
}
function platform(): 'ios' | 'android' | 'other' {
    const ua = getUA()
    if (/iPhone|iPad|iPod/i.test(ua)) return 'ios'
    if (/Android/i.test(ua)) return 'android'
    return 'other'
}

export default function AppDownloadBanner() {
    const { data } = useSupport()
    const storeUrl = (): string | null => {
        const p = platform()
        if (p === 'ios' && IOS_STORE_URL) return IOS_STORE_URL
        if (p === 'android' && ANDROID_STORE_URL) return ANDROID_STORE_URL
        return null
    }

    const IOS_STORE_URL = data?.result?.iosDownloadLink

    const ANDROID_STORE_URL = data?.result?.androidDownloadLink

    const t = useTranslations()
    const [visible, setVisible] = useState(false)
    const intervalRef = useRef<number | null>(null)

    useEffect(() => {
        if (!isClient()) return
        
        if (!isMobile() || isWebView() || isStandalonePWA()) return
       
        const url = storeUrl()
        if (!url) return

        const maybeShow = () => {
            const now = Date.now()
            const nextAtRaw = localStorage.getItem(STORAGE_NEXT_AT)
            const nextAt = nextAtRaw ? parseInt(nextAtRaw, 10) : 0
            if (Number.isNaN(nextAt)) {
                localStorage.removeItem(STORAGE_NEXT_AT)
            }
            if (!nextAt || now >= nextAt) {
                setVisible(true)
            }
        }

        
        maybeShow()

       
        intervalRef.current = window.setInterval(
            maybeShow,
            SHOW_EVERY_MS
        ) as unknown as number

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [])

    const handleDismiss = () => {
        setVisible(false)
        const now = Date.now()
        localStorage.setItem(STORAGE_DISMISSED_AT, String(now))
        localStorage.setItem(STORAGE_NEXT_AT, String(now + SHOW_EVERY_MS)) // snooze for 1h
    }

    if (!visible) return null

    const url = storeUrl()
    if (!url) return null

  
    if ('getInstalledRelatedApps' in navigator) {
        // @ts-ignore
        navigator.getInstalledRelatedApps().then((apps: any[]) => {
            // If you detect your native app, you could auto-hide:
            // if (apps?.length) setVisible(false)
            console.log({ apps })
        })
    }

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                width: '100%',
                padding: '10px 16px',
                textAlign: 'center',
                zIndex: 9999,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                animation: 'slideDown 0.8s ease-out',
            }}
            className="border-t border-t-grayscale-100 bg-gray-50"
            role="dialog"
            aria-live="polite"
            aria-label="App download banner"
        >
            <Button
                variant="ghost"
                onClick={handleDismiss}
                className="absolute -top-1 start-1 p-2 text-2xl text-grayscale-950"
                aria-label="Dismiss app banner"
            >
                ×
            </Button>

            <style>{`
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0%); opacity: 1; }
        }
        .banner-content {
          display: flex;
          align-items: center;
          gap: 12px;
          max-width: 900px;
          flex-wrap: wrap;
        }
      `}</style>

            <div className="banner-content">
                <span className="mx-auto flex flex-row items-center justify-center ps-3 text-primary-600">
                    {t('Get-the-4Sough-app-for-a-better-experience')}
                </span>

                <a
                    className="mx-auto w-full max-w-[250px]"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                        // optional tracking
                        try {
                            localStorage.setItem(
                                STORAGE_NEXT_AT,
                                String(Date.now() + SHOW_EVERY_MS)
                            )
                        } catch {}
                    }}
                >
                    <Button className="w-full gap-2">
                        <Image
                            src={'/images/icons/app/5.svg'}
                            alt="Store icon"
                            width={25}
                            height={40}
                            className="text-white"
                            style={{ color: '#fff' }}
                        />
                        {t('download-application')}
                    </Button>
                </a>
            </div>
        </div>
    )
}
