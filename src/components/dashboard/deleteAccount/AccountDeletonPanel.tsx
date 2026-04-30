'use client'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import * as React from 'react'

import { AlertTriangle, Clock } from 'lucide-react'
import { useTranslations } from 'next-intl'
import useUserData from '@/queries/user/useUserData'
import { cn } from '@/lib/utils'
import { UserDeletionRequestStatusEnum } from '@/_types/user'

export default function AccountDeletionPanel({
    onCancel,
    className,
}: {
    onCancel?: () => void
    className?: string
}) {
    const { refetch, status, userData } = useUserData()
    const endsAt = new Date(
        Date.now() +
            (userData?.deletionRequestRemaining ||
            userData?.deletionRequestRemaining == 0
                ? Number(userData?.deletionRequestRemaining) * 1000
                : 15 * 60 * 1000)
    ).toISOString()

    const endTime = React.useMemo(() => new Date(endsAt).getTime(), [endsAt])

    const [remaining, setRemaining] = React.useState(() => endTime - Date.now())

    React.useEffect(() => {
        const id = setInterval(() => setRemaining(endTime - Date.now()), 1000)
        return () => clearInterval(id)
    }, [endTime])

    const { mm, ss } = formatRemainingTime(remaining)

    React.useEffect(() => {
        if (remaining == 0 && status !== 'loading') {
            refetch()
        }
    }, [remaining])

    const t = useTranslations()

    if (
        !userData?.deletionRequestStatus ||
        (Number(mm) === 0 && Number(ss) === 0)
    )
        return

    return (
        userData?.deletionRequestStatus !==
            UserDeletionRequestStatusEnum.CANCELED && (
            <div className={cn('mx-auto w-full max-w-5xl px-4', className)}>
                <Alert className="relative rounded-xl border-warning-500 bg-amber-50 p-4 font-normal text-warning-700 md:p-5">
                    <div className="flex gap-3">
                        <div className="mt-0.5 shrink-0">
                            <AlertTriangle className="h-5 w-5" aria-hidden />
                        </div>
                        <div className="min-w-0 space-y-1">
                            <AlertTitle className="font-semibold">
                                {t('Account-Deletion-in-Progress')}
                            </AlertTitle>
                            <AlertDescription className="text-sm leading-relaxed">
                                {t(
                                    'Per-your-request-we-started-the-process-of-deleting-your-account-and-all-associated-data'
                                )}
                                <br />
                                <br />
                                {t(
                                    'If-you-did-not-make-this-request-please'
                                )}{' '}
                                <a
                                    href="#support"
                                    className="font-semibold text-warning-700 underline underline-offset-4 hover:no-underline"
                                >
                                    {t('contact-support-team')}
                                </a>{' '}
                                {t(
                                    'immediately-to-ensure-the-security-of-your-account-Unauthorized-actions-may-indicate-that-your-account-has-been-compromised'
                                )}
                            </AlertDescription>
                            {Number(mm) === 0 && Number(ss) === 0 ? (
                                ''
                            ) : (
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
                                        {mm}:{ss}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </Alert>

                {/* Status row */}
                {/* <Card className="mt-4 p-4 md:p-5">
                <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h3 className="text-base font-semibold">
                                {t('Account-Status')}
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                {t('Account-Created')}{' '}
                                {created.toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}{' '}
                                at{' '}
                                {created.toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </p>
                        </div>
                        <div className="mt-1">
                            <Button variant="destructive" onClick={onCancel}>
                                {t('Cancel-Delete-Request')}
                            </Button>
                        </div>
                    </div>
                    <div className="h-[1px] w-full bg-grayscale-300" />
                    <p className="text-xs text-muted-foreground">
                        {t(
                            'You-can-cancel-the-deletion-any-time-before-the-countdown-ends-Once-the-timer-reaches-zero'
                        )}
                    </p>
                </div>
            </Card> */}
            </div>
        )
    )
}

export function formatRemainingTime(ms: number) {
    const totalSec = Math.floor(Math.max(0, ms) / 1000)
    const mm = Math.floor(totalSec / 60)
        .toString()
        .padStart(2, '0')
    const ss = Math.floor(totalSec % 60)
        .toString()
        .padStart(2, '0')
    return { mm, ss }
}
