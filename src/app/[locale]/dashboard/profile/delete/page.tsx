'use client'
import dynamic from 'next/dynamic'

export default function page() {
    const DeleteAccountPage = dynamic(
        () => import('@/components/dashboard/deleteAccount/DeleteAccount')
    )

    return <DeleteAccountPage />
}
