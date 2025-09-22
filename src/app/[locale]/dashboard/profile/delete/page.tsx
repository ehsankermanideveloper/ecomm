'use client'

import OTPCode from '@/components/dashboard/CustomerProfile/component/deleteAccount/OTPCode'
import LayoutMobile from '@/components/mobileLayout'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useLargeScreen from '@/hooks/useLargeScreen'
import { Link, useRouter } from '@/navigation'
import useProfile from '@/queries/profile/useProfile'
import useUserData from '@/queries/user/useUserData'
import { ArrowLeft, Danger } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React, { useState } from 'react'

export default function DeletePage() {
    const router = useRouter()
    const t = useTranslations()
    const largeScreen = useLargeScreen()
    const { user } = useUserData()
    const userData = user?.user

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

    const { requestCode } = useProfile()

    const handleDeleteRequest = () => {
        requestCode.mutateAsync(undefined, {
            onSuccess: (res) => {
                if (res.success) setIsModalOpen(true)
            },
        })
    }
    return (
        <LayoutMobile title={t('profile')} backUrl="/dashboard">
            {/* Back Button to profile page */}
            {largeScreen && (
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 font-semibold text-grayscale-950"
                >
                    <ArrowLeft size={20} className="rtl:rotate-180" />
                    {t('delete-account')}
                </button>
            )}

            <div className="space-y-5 py-5">
                {/* Warning Note */}
                <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm font-normal text-yellow-700">
                    <div>
                        <Danger size={24} />
                    </div>

                    <p>
                        {t.rich('delete-account-message', {
                            email: () => <strong>{userData?.email}</strong>,
                        })}
                    </p>
                </div>

                {/* Notes */}
                <ul className="list-inside list-disc ps-2 text-sm font-medium text-grayscale-900">
                    <p className="mb-1 text-lg font-semibold text-grayscale-900">
                        Before You Delete Your Account
                    </p>
                    <li>
                        You will no longer be able access your account,
                        including any services, subscriptions, or content linked
                        to it.
                    </li>
                    <li>
                        Your order history will be lost and you won't be able to
                        download past invoices or purchases.
                    </li>
                    <li>
                        Any digital content (e.g., downloads, cloud-stored
                        content) will be permanently removed.
                    </li>
                    <li>Active subscriptions or services will be canceled.</li>
                </ul>

                <ul className="list-inside list-disc ps-2 text-sm font-medium text-grayscale-900">
                    <p className="mb-1 text-lg font-semibold text-grayscale-900">
                        Consider These Alternatives
                    </p>
                    <p className="text-lg font-semibold text-error-500">
                        Before you permanently delete your account, you may want
                        to:
                    </p>
                    <li>Update your email address or passowrd</li>
                    <li>Change your communication preferences</li>
                    <li>
                        <Link
                            href={'/contact-us'}
                            className="text-primary-500 hover:underline"
                        >
                            Contact support
                        </Link>{' '}
                        to resolve a specific issue
                    </li>
                </ul>

                <ul className="list-inside list-disc ps-2 text-sm font-medium text-grayscale-900">
                    <p className="mb-1 text-lg font-semibold text-grayscale-900">
                        Ready to Delete?
                    </p>
                    <p className="text-lg font-semibold text-error-500">
                        To confirm your request, follow these steps:
                    </p>
                    <li>
                        Click the button below to start the deletion process.
                    </li>
                    <li>Verify your identity for security purposes.</li>
                    <li>
                        Confirm that you understand the consequences of deleting
                        your account.
                    </li>
                </ul>

                <Button
                    type="button"
                    variant={'destructive'}
                    className="bg-error-800"
                    onClick={handleDeleteRequest}
                    loading={requestCode.isPending}
                >
                    Request to Delete Account
                </Button>

                <p className="text-lg font-semibold text-error-500">
                    If you have questions or need help?{' '}
                    <Link
                        href={'/contact-us'}
                        className="text-primary-500 underline"
                    >
                        contact us
                    </Link>
                </p>
            </div>

            <Modal2
                // open={isModalOpen}
                open={true}
                trigger
                className="max-w-[522px]"
                component={<OTPCode />}
            />
        </LayoutMobile>
    )
}
