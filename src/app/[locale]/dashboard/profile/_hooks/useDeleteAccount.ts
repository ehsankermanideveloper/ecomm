'use client'

import { useCallback, useState } from 'react'
import { toast } from 'react-toastify'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/navigation'
import { useQueryClient } from '@tanstack/react-query'

import {
    useSendDeletionOTP,
    useVerifyDeletionOTP,
} from '@/app/[locale]/dashboard/profile/_queries/useDeletionOTP'
import useUserData from '@/queries/user/useUserData'

export const useDeleteAccount = () => {
    const t = useTranslations()
    const router = useRouter()
    const queryClient = useQueryClient()
    const { refetch } = useUserData()

    const sendOTPMutation = useSendDeletionOTP()
    const verifyOTPMutation = useVerifyDeletionOTP()

    const [showOTPModal, setShowOTPModal] = useState(false)

    // ✅ send otp
    const sendOTP = useCallback(() => {
        sendOTPMutation.mutate(undefined, {
            onSuccess: (res) => {
                if (res?.success) {
                    toast.success(res?.snackbar?.message)
                    setShowOTPModal(true)
                } else {
                    toast.warn(res?.snackbar?.message)
                }
            },
            onError: () => toast.error(t('message-wrong')),
        })
    }, [sendOTPMutation, t])

    // ✅ verify otp
    const verifyOTP = useCallback(
        (code: string) => {
            verifyOTPMutation.mutate(
                { code },
                {
                    onSuccess: (res) => {
                        if (res?.success) {
                            toast.success(res?.snackbar?.message)

                            setShowOTPModal(false)

                            refetch()
                            queryClient.invalidateQueries({
                                queryKey: ['userData'],
                            })

                            // router.push('/')
                        } else {
                            toast.warn(res?.snackbar?.message)
                        }
                    },
                    onError: () => toast.error(t('message-wrong')),
                }
            )
        },
        [verifyOTPMutation, t, router, refetch, queryClient]
    )

    return {
        showOTPModal,
        setShowOTPModal,

        sendOTP,
        verifyOTP,

        isSending: sendOTPMutation.isPending,
        isVerifying: verifyOTPMutation.isPending,
    }
}
