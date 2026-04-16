'use client'
import { TypeOfAction, UserAgeRangeEnum } from '@/queries/auth'

import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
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

const useParams = () => {
    const setParamsFn = (params: Partial<ParamsType>) => {
        if (typeof window !== 'undefined') {
            const urlParams = new URLSearchParams(window?.location?.search)
            Object.keys(params).forEach((key) => {
                if (params[key as keyof ParamsType] !== undefined) {
                    urlParams.set(
                        key,
                        params[key as keyof ParamsType] as string
                    )
                }
            })
            const newUrl = `${window.location.pathname}?${urlParams.toString()}`
            window.history.replaceState(null, '', newUrl)
        }
    }

    const params =
        typeof window !== 'undefined'
            ? new URLSearchParams(window?.location?.search)
            : []
    const paramsObj: Partial<ParamsType> = {}
    params.forEach((value, key) => {
        paramsObj[key as keyof ParamsType] = value as any
    })

    const searchParams = useSearchParams()

    const param = useMemo(
        () => (key: ParamsEnum) => searchParams.get(key),
        [searchParams]
    )
    const clearParams = () => {
        const url =
            typeof window !== 'undefined'
                ? window.location.href.split('?')[0]
                : ''
        window.history.replaceState(null, '', url)
    }

    return { param, setParamsFn, clearParams }
}
export default useParams
