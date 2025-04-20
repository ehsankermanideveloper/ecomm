'use client'
import { useParams } from 'next/navigation'

export default function useDir() {
    const { locale } = useParams()

    return locale === 'ps' || locale === 'fa-AF' ? 'rtl' : 'ltr'
}
