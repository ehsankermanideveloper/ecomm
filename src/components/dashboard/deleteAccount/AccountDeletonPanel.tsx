import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import * as React from 'react'

import useUserData from '@/queries/user/useUserData'
import { AlertTriangle, Clock } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useInterval } from 'usehooks-ts'

/**
 * AccountDeletionPanel
 * ------------------------------------------------------------
 * A composable panel that mirrors the attached design:
 *  - Yellow warning alert with title, body, link to support, and a live countdown
 *  - "Account Status" section with creation date
 *  - Right-aligned destructive button to cancel deletion
 *
 * Props:
 *  - createdAt: Date | string (ISO)
 *  - endsAt: Date | string (ISO)  -> when the deletion countdown ends
 *  - onCancel: () => void         -> handler for cancel button
 *  - className?: string           -> optional wrapper classes
 */

export default function AccountDeletionPanel({
    createdAt,
    endsAt,
    onCancel,
    className,
    timer,
}: {
    createdAt: Date | string
    endsAt: Date | string
    onCancel: () => void
    className?: string
    timer?: number
}) {
    const endTime = React.useMemo(() => new Date(endsAt).getTime(), [endsAt])
    const { refetch, status } = useUserData()

    const [remaining, setRemaining] = React.useState(() => endTime - Date.now())

    const [time, setTime] = React.useState<number>(timer ?? 0)

    useInterval(() => {
        if (time <= 0) return
        setTime((prev) => prev - 1)
    }, 1000)

    const minutes = Math.floor(time / 60)
        .toString()
        .padStart(2, '0')
    const seconds = (time % 60).toString().padStart(2, '0')

    React.useEffect(() => {
        const id = setInterval(() => setRemaining(endTime - Date.now()), 1000)
        return () => clearInterval(id)
    }, [endTime])

    const { mm, ss } = formatMs(remaining)

    React.useEffect(() => {
        if (remaining == 0 && status !== 'loading') {
            refetch()
        }
    }, [remaining])

    const created = new Date(createdAt)
    const t = useTranslations()

    return (
        <div className={'mx-auto w-full max-w-5xl ' + (className ?? '')}>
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
                            {t('If-you-did-not-make-this-request-please')}{' '}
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
                        <div className="da flex items-center gap-2 pt-2 text-sm font-medium text-amber-900">
                            <Clock className="h-4 w-4" aria-hidden />
                            <span className="font-semibold text-warning-600">
                                {t('Time-remaining')}
                            </span>
                            <span
                                aria-live="polite"
                                aria-atomic="true"
                                className="w-10 tabular-nums"
                                dir="ltr"
                            >
                                {minutes}:{seconds}
                            </span>
                        </div>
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
}

function formatMs(ms: number) {
    const clamped = Math.max(0, ms)
    const totalSec = Math.floor(clamped / 1000)
    const mm = Math.floor(totalSec / 60)
        .toString()
        .padStart(2, '0')
    const ss = Math.floor(totalSec % 60)
        .toString()
        .padStart(2, '0')
    return { mm, ss }
}

// Example usage (remove in production):
export function Demo() {
    // 15 minutes from now
    const fifteenMinutesFromNow = new Date(
        Date.now() + 15 * 60 * 1000
    ).toISOString()
    return (
        <div className="p-6">
            <AccountDeletionPanel
                createdAt={new Date('2022-09-05T16:01:00')}
                endsAt={fifteenMinutesFromNow}
                onCancel={() => alert('Cancel deletion clicked')}
            />
        </div>
    )
}
