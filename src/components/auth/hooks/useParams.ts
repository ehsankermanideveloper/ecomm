'use client'
import { withRouteLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
import { TypeOfAction, UserAgeRangeEnum } from '@/queries/auth'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import { FormType } from '../AuthModal'
import { InputType } from '../VerifyEmailOrMobile'

type ParamsType = {
    available?: boolean
    hasPassword?: boolean
    needCaptcha?: boolean
    type: TypeOfAction
    formType: FormType
    emailOrPhoneNumber: string
    codeTime?: string | number
    backUrl?: string
    token?: string
    firstName?: string
    lastName?: string
    birthDate?: string
    typeOfUserName?: InputType
    ttl?: number
    message?: string
    email?: string
    ageRange: UserAgeRangeEnum
}

export enum ParamsEnum {
    available = 'available',
    hasPassword = 'hasPassword',
    needCaptcha = 'needCaptcha',
    type = 'type',
    formType = 'formType',
    form = 'form',
    emailOrPhoneNumber = 'emailOrPhoneNumber',
    codeTime = 'codeTime',
    backUrl = 'backUrl',
    token = 'token',
    firstName = 'firstName',
    lastName = 'lastName',
    birthDate = 'birthDate',
    typeOfUserName = 'typeOfUserName',
    ttl = 'ttl',
    message = 'message',
    email = 'email',
    ageRange = 'ageRange',
    requestTime = 'requestTime',
}

function removeAuthQueryParams(searchParams: URLSearchParams): URLSearchParams {
    const next = new URLSearchParams(searchParams.toString())
    for (const key of Object.values(ParamsEnum)) {
        next.delete(key)
    }
    return next
}

const useParams = () => {
    const pathname = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    const setParamsFn = useCallback(
        (params: Partial<ParamsType>) => {
            const urlParams = new URLSearchParams(searchParams.toString())
            Object.keys(params).forEach((key) => {
                if (params[key as keyof ParamsType] !== undefined) {
                    urlParams.set(
                        key,
                        params[key as keyof ParamsType] as string,
                    )
                }
            })
            const qs = urlParams.toString()
            const href = qs ? `${pathname}?${qs}` : pathname

            withRouteLoadingSuppressed(() => {
                router.replace(href, { scroll: false })
            })
        },
        [pathname, router, searchParams],
    )

    const param = useMemo(
        () => (key: ParamsEnum) => searchParams.get(key),
        [searchParams],
    )

    const clearParams = useCallback(() => {
        const urlParams = removeAuthQueryParams(
            new URLSearchParams(searchParams.toString()),
        )
        const qs = urlParams.toString()
        const href = qs ? `${pathname}?${qs}` : pathname

        withRouteLoadingSuppressed(() => {
            router.replace(href, { scroll: false })
        })
    }, [pathname, router, searchParams])

    return { param, setParamsFn, clearParams }
}
export default useParams
