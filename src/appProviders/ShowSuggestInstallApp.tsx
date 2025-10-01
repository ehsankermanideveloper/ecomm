'use client'
import { Button } from '@/components/ui/button'
import { Icon, Mobile } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'
const IOS_STORE_URL =
    'https://apps.apple.com/app/4sough-online-commerce/id6752571635'
const ANDROID_STORE_URL = ''
const LOCAL_STORAGE_KEY = 'appDownloadBannerDismissed'
function isMobile(): boolean {
    if (typeof window === 'undefined') return false
    const ua = navigator.userAgent || navigator.vendor || (window as any).opera
    return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(ua)
}
function isWebView(): boolean {
    if (typeof window === 'undefined') return false
    const ua = navigator.userAgent || navigator.vendor || (window as any).opera
    const isIOSWebView = /iPhone|iPod|iPad/.test(ua) && !/Safari/.test(ua)
    const isAndroidWebView =
        /\bwv\b/.test(ua) ||
        (/Android/.test(ua) && /Version\/[\d.]+/.test(ua) && !/Chrome/.test(ua))
    const isCustomApp = ua.includes('MyWebViewApp')
    return isIOSWebView || isAndroidWebView || isCustomApp
}
export default function AppDownloadBanner() {
    const [visible, setVisible] = useState(false)
    const [downloadUrl, setDownloadUrl] = useState('')
    const t = useTranslations()
    useEffect(() => {
        const dismissed = localStorage.getItem(LOCAL_STORAGE_KEY)
        if (dismissed === 'true') return
        if (isMobile() && !isWebView()) {
            const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)
            setDownloadUrl(isIOS ? IOS_STORE_URL : ANDROID_STORE_URL)
            setVisible(true)
        }
    }, [])
    const handleDismiss = () => {
        setVisible(false)
        localStorage.setItem(LOCAL_STORAGE_KEY, 'true')
    }
    if (!visible) return null

    if ('getInstalledRelatedApps' in navigator) {
        // @ts-ignore
        navigator.getInstalledRelatedApps().then((apps) => {
            console.log(apps) // Array of installed PWA or related apps
        })
    }

    return (
        <div
            style={{
                position: 'fixed',
                bottom: 0,
                width: '100%',
                color: '#fff',
                padding: '5px 16px',
                textAlign: 'center',
                zIndex: 9999,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                animation: 'slideUp 0.4s ease-out',
            }}
            className="border-t border-t-grayscale-100 bg-gray-50"
        >
            <Button
                variant={'ghost'}
                onClick={handleDismiss}
                className="absolute -top-1 start-1 p-2 text-2xl text-grayscale-950"
                aria-label="Dismiss app banner"
            >
                ×
            </Button>

            <style jsx>{`
                @keyframes slideUp {
                    from {
                        transform: translateY(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0%);
                        opacity: 1;
                    }
                }
                .banner-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    max-width: 900px;
                    flex-wrap: wrap;
                }
                .download-link {
                    color: #fff;
                    font-weight: bold;
                    text-decoration: underline;
                }
                .dismiss-button {
                    background: transparent;
                    border: none;
                    color: #fff;
                    font-size: 20px;
                    margin-left: auto;
                    cursor: pointer;
                }
            `}</style>
            <div className="banner-content">
                <span className="mx-auto flex flex-row items-center justify-center ps-3 text-primary-600">
                    {t('Get-the-4Sough-app-for-a-better-experience')}
                </span>
                <a
                    className="download-link mx-auto w-full max-w-[250px]"
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Button className="w-full gap-2">
                        <Image
                            src={'images/icons/app/5.svg'}
                            alt="ios app "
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
