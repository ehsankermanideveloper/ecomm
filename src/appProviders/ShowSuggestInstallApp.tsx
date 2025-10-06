'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import useSupport from '@/queries/settings/useSupport'

/** Storage key + timings */
const STORAGE_DISMISSED_AT = 'appDownloadBannerDismissedAt' // ms timestamp of last dismiss
const CHECK_EVERY_MS = 10 * 60 * 1000 // هر ۱۰ دقیقه
const RESHOW_AFTER_MS = 60 * 60 * 1000 // بعد از ۱ ساعت دوباره نمایش بده

function isClient() {
  return typeof window !== 'undefined'
}
function getUA() {
  if (!isClient()) return ''
  return navigator.userAgent || (navigator as any).vendor || (window as any).opera || ''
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
  // iOS
  // @ts-ignore
  if (window.navigator.standalone) return true
  // others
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
  const t = useTranslations()
  const [visible, setVisible] = useState(false)
  const intervalRef = useRef<number | null>(null)

  const IOS_STORE_URL = data?.result?.iosDownloadLink || ''
  const ANDROID_STORE_URL = data?.result?.androidDownloadLink || ''

  const storeUrl = (): string | null => {
    const p = platform()
    if (p === 'ios' && IOS_STORE_URL) return IOS_STORE_URL
    if (p === 'android' && ANDROID_STORE_URL) return ANDROID_STORE_URL
    return null
  }

  useEffect(() => {
    if (!isClient()) return
    if (!isMobile() || isWebView() || isStandalonePWA()) return

    const url = storeUrl()
    // اگر هنوز لینک آماده نیست، منتظر بمان (اثر دوباره با تغییر data اجرا می‌شود)
    if (!url) return

    const maybeShow = () => {
      const now = Date.now()
      const dismissedRaw = localStorage.getItem(STORAGE_DISMISSED_AT)

      // بار اول: هنوز چیزی ثبت نشده → نمایش
      if (!dismissedRaw) {
        setVisible(true)
        return
      }

      const dismissedAt = parseInt(dismissedRaw, 10)
      if (Number.isNaN(dismissedAt)) {
        localStorage.removeItem(STORAGE_DISMISSED_AT)
        setVisible(true)
        return
      }

      // اگر بیش از ۱ ساعت از آخرین بستن گذشته، دوباره نمایش بده
      if (now - dismissedAt >= RESHOW_AFTER_MS) {
        setVisible(true)
      }
    }

    // چک اولیه (نمایش در اولین بازدید)
    maybeShow()

    // هر ۱۰ دقیقه چک کن
    intervalRef.current = window.setInterval(maybeShow, CHECK_EVERY_MS) as unknown as number

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // با تغییر لینک‌ها (پس از لود useSupport) دوباره منطق اجرا شود
  }, [data?.result?.iosDownloadLink, data?.result?.androidDownloadLink])

  const handleDismiss = () => {
    setVisible(false)
    localStorage.setItem(STORAGE_DISMISSED_AT, String(Date.now()))
  }

  if (!visible) return null

  const url = storeUrl()
  if (!url) return null

  // Optional: اگر اپ نصب بود، می‌تونی مخفی کنی
  if ('getInstalledRelatedApps' in navigator) {
    // @ts-ignore
    navigator.getInstalledRelatedApps().then((apps: any[]) => {
      // if (apps?.length) setVisible(false)
      // console.log({ apps })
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
            // اگر خواستی با کلیک هم مثل بستن، دفعه بعد ۱ ساعت بعد نشان داده شود:
            try { localStorage.setItem(STORAGE_DISMISSED_AT, String(Date.now())) } catch {}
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
