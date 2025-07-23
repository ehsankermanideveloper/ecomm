'use client'
import { redirect } from '@/navigation'
import { useParams } from 'next/navigation'

export default function Page() {
    const { locale } = useParams()
    redirect({ href: '/', locale: locale as string })
}
