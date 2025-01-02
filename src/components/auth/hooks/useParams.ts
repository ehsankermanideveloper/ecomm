import { typeOfAction } from '@/queries/auth'
import { FormType } from '..'
import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'

type ParamsType = {
    available?: boolean
    hasPassword?: boolean
    needCaptcha?: boolean
    type: typeOfAction
    formType: FormType
    emailOrPhoneNumber: string
    codeTime?: string|number
    backUrl?: string
    token?:string
}

export enum ParamsEnum {
    available = 'available',
    hasPassword = 'hasPassword',
    needCaptcha = 'needCaptcha',
    type = 'type',
    formType = 'formType',
    emailOrPhoneNumber = 'emailOrPhoneNumber',
    codeTime = 'codeTime',
    backUrl = 'backUrl',
    token="token"
}

const useParams = () => {
    const setParamsFn = (params: Partial<ParamsType>) => {
        const urlParams = new URLSearchParams(window.location.search)
        Object.keys(params).forEach((key) => {
            if (params[key as keyof ParamsType] !== undefined) {
                urlParams.set(key, params[key as keyof ParamsType] as string)
            }
        })
        const newUrl = `${window.location.pathname}?${urlParams.toString()}`
        window.history.replaceState(null, '', newUrl)
    }
    const params = new URLSearchParams(window.location.search)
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
        const url = window.location.href.split('?')[0]
        window.history.replaceState(null, '', url)
    }

    return { param, setParamsFn, clearParams }
}
export default useParams
