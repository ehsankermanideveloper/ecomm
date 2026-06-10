'use client'

import { UserDeletionRequestStatusEnum } from '@/_types/user'
import LayoutMobile from '@/components/mobileLayout'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useLargeScreen from '@/hooks/useLargeScreen'
import useLocaleDateFNS from '@/hooks/useLocaleDateFNS'
import { Link, useRouter } from '@/navigation'
import useProfile from '@/queries/profile/useProfile'
import useUserData from '@/queries/user/useUserData'
import { ArrowLeft, Clock, Danger } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import ModalConfirmDeleteAccount from '@/app/[locale]/dashboard/profile/_components/deleteAccount/ModalConfirmDeleteAccount'
import { useDeleteAccount } from '@/app/[locale]/dashboard/profile/_hooks/useDeleteAccount'
import CancelOrderOTPModal from '@/app/[locale]/dashboard/order/_components/shared/cancel-order/CancelOrderOTPModal'
import { formatRemainingTime } from './AccountDeletionPanel'
import CountdownTimer from '@/components/downTimer'
import { useCountdown } from '@/components/auth/hooks/useTimeLeft'

export default function DeleteAccountPage() {
    const router = useRouter()
    const locale = useLocale()
    const t = useTranslations()
    const largeScreen = useLargeScreen()

    const { user, refetch, logoutUser } = useUserData()

    React.useEffect(() => {
        refetch()
    }, [])

    const userData = user?.user

    const { cancelDeletion } = useProfile()
    const { secondsLeft } = useCountdown({
        seconds: userData?.deletionRequestRemaining || 0,
    })

    useEffect(() => {
        if (
            secondsLeft === 1 &&
            userData?.deletionRequestStatus ===
                UserDeletionRequestStatusEnum.PENDING_CONFIRMATION
        ) {
            logoutUser()
        }
    }, [secondsLeft])
    const [isModalOpen, setIsModalOpen] = useState(false)

    const {
        showOTPModal,
        setShowOTPModal,
        sendOTP,
        verifyOTP,
        isSending,
        isVerifying,
    } = useDeleteAccount()

    const isJalali = locale === 'fa-AF' || locale === 'ps'

    const { mm, ss } = formatRemainingTime(
        userData?.deletionRequestRemaining || 0
    )

    const { date } = useLocaleDateFNS(
        userData?.deletionRequestCreatedAt
            ? new Date(userData.deletionRequestCreatedAt)
            : new Date(),
        {
            dateFormat: isJalali ? 'MMMM d, yyyy' : 'MMM d, yyyy',
            timeFormat: 'HH:mm',
        }
    )

    const handleCancelRequest = () => {
        cancelDeletion.mutateAsync(undefined, {
            onSuccess: (res) => {
                if (res.success) {
                    // router.push('/')
                    refetch()
                }

                toast[res.success ? 'success' : 'warn'](res.snackbar?.message)
            },
        })
    }

    const ContantUsLink = () => (
        <p className="text-lg font-semibold text-error-500">
            {t.rich('account-delete-help', {
                link: (chunk) => (
                    <Link
                        href="/contact-us"
                        className="text-primary-500 underline"
                    >
                        {chunk}
                    </Link>
                ),
            })}
        </p>
    )

    return (
        <LayoutMobile
            title={largeScreen ? t('profile') : t('delete-account')}
            backUrl="/dashboard/overview"
        >
            {/* Desktop Back */}
            {largeScreen && (
                <div className="flex items-center gap-2 font-semibold text-grayscale-950">
                    <button onClick={() => router.back()}>
                        <ArrowLeft size={24} className="rtl:rotate-180" />
                    </button>
                    <div>
                        <p className="text-2xl">{t('delete-account')}</p>
                        {/* <span className="font-semibold text-grayscale-700">
                            اطلاعات و فعالیت‌های ملک شما در لحظه
                        </span> */}
                    </div>
                </div>
            )}

            <div className="space-y-5 py-5">
                {/* =========================
                    حالت درخواست در حال بررسی
                ========================== */}

                {userData?.deletionRequestStatus ===
                UserDeletionRequestStatusEnum.PENDING_CONFIRMATION ? (
                    <>
                        <p className="text-grayscale-700">
                            {t('delete-account-request')}
                        </p>

                        {/* <div>
                            <p className="text-grayscale-950">
                                <strong className="text-lg capitalize">
                                    ⌛ {t('status')}:
                                </strong>{' '}
                                {t('under-review')}
                            </p>
                            <p className="text-grayscale-950">
                                <strong className="text-lg capitalize">
                                    📅 {t('requested-on')}:
                                </strong>{' '}
                                {date}
                            </p>
                        </div> */}

                        {userData?.deletionRequestRemaining && (
                            <div className="da flex items-center gap-2 pt-2 text-sm font-medium text-amber-900">
                                <Clock className="h-4 w-4" aria-hidden />
                                <span className="font-semibold text-warning-600">
                                    {t('Time-remaining')}
                                </span>
                                <span
                                    aria-live="polite"
                                    aria-atomic="true"
                                    className="tabular-nums"
                                >
                                    <CountdownTimer
                                        timeLeft={secondsLeft}
                                        showSlider={false}
                                        seconds={
                                            userData?.deletionRequestRemaining ||
                                            0
                                        }
                                        className="mx-auto"
                                    />
                                </span>
                            </div>
                        )}

                        <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm text-yellow-700">
                            <Danger size={24} />
                            <p>
                                {t.rich('unauthorized-access', {
                                    link: (chunk) => (
                                        <Link
                                            href="/contact-us"
                                            className="underline"
                                        >
                                            <strong>{chunk}</strong>
                                        </Link>
                                    ),
                                })}
                            </p>
                        </div>

                        <Button
                            onClick={handleCancelRequest}
                            disabled={cancelDeletion.isPending}
                            className="max-md:fixed max-md:bottom-5 max-md:left-4 max-md:right-4"
                        >
                            {t('cancel-delete-request')}{' '}
                            {cancelDeletion.isPending ? '...' : ''}
                        </Button>
                    </>
                ) : (
                    <>
                        {/* =========================
                            حالت عادی (قبل از درخواست)
                        ========================== */}

                        <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm text-yellow-700">
                            <Danger size={24} />
                            <p>
                                {t.rich('delete-account-message', {
                                    email: () => (
                                        <strong dir="ltr">
                                            {userData?.email ?? userData?.phone}
                                        </strong>
                                    ),
                                })}
                            </p>
                        </div>

                        <strong className="mt-6 block text-xl text-primary-600">
                            {t('sorry-go')}
                        </strong>

                        {/* Notes */}
                        <ul className="list-outside list-disc ps-2 text-sm font-medium text-grayscale-900">
                            <p className="mb-1 text-lg font-semibold">
                                {t('before-delete-account')}
                            </p>
                            <li>{t('account-delete-warning')}</li>
                            <li>{t('account-delete-history')}</li>
                            <li>{t('account-delete-content')}</li>
                            <li>{t('account-delete-subscriptions')}</li>
                        </ul>

                        <ul className="list-outside list-disc ps-2 text-sm font-medium text-grayscale-900">
                            <p className="mb-1 text-lg font-semibold">
                                {t('account-delete-alternatives-title')}
                            </p>
                            <p className="text-lg font-semibold text-error-500">
                                {t('account-delete-alternatives-description')}
                            </p>
                            <li>{t('account-update-credentials')}</li>
                            <li>{t('communication-preferences')}</li>
                            <li>
                                {t.rich('account-resolve-issue', {
                                    link: (value) => (
                                        <Link
                                            href="/contact-us"
                                            className="text-primary-600 underline"
                                        >
                                            {value}
                                        </Link>
                                    ),
                                })}
                            </li>
                        </ul>

                        <ul className="list-decimal ps-2 text-sm font-medium text-grayscale-900">
                            <p className="mb-1 text-lg font-semibold">
                                {t('account-delete-confirmation')}
                            </p>
                            <p className="text-lg font-semibold text-error-500">
                                {t('account-delete-steps')}
                            </p>
                            <li>{t('account-delete-step1')}</li>
                            <li>{t('account-delete-step2')}</li>
                            <li>{t('account-delete-step3')}</li>
                        </ul>

                        {!largeScreen && <ContantUsLink />}

                        {/* =========================
                            Confirm Modal
                        ========================== */}
                        <div className="p-5 max-md:fixed max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:bg-white">
                            <Modal2
                                open={isModalOpen}
                                onClose={() => setIsModalOpen(false)}
                                trigger={
                                    <Button
                                        variant="destructive"
                                        className="bg-error-600 max-md:w-full"
                                        onClick={() => setIsModalOpen(true)}
                                    >
                                        {t('account-delete-request')}
                                    </Button>
                                }
                                className="md:max-w-[400px]"
                                component={
                                    <ModalConfirmDeleteAccount
                                        loading={isSending}
                                        onClose={() => setIsModalOpen(false)}
                                        onConfirm={() => {
                                            sendOTP()
                                            setIsModalOpen(false)
                                        }}
                                    />
                                }
                            />
                        </div>

                        {/* =========================
                            OTP Modal
                        ========================== */}
                        <CancelOrderOTPModal
                            open={showOTPModal}
                            onClose={() => setShowOTPModal(false)}
                            onOpenChange={(open) =>
                                !open && setShowOTPModal(false)
                            }
                            onSubmit={verifyOTP}
                            isLoading={isVerifying}
                        />

                        {largeScreen && <ContantUsLink />}
                    </>
                )}
            </div>
        </LayoutMobile>
    )
}
