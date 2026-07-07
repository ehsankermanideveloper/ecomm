'use client'

import {
    AuthParamsType,
    clearAuthParams,
    ParamsEnum,
    selectAuthParams,
    setAuthParams,
} from '@/redux/auth/authParamsSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { useCallback } from 'react'

export { ParamsEnum }
export type ParamsType = AuthParamsType

const useParams = () => {
    const dispatch = useAppDispatch()
    const authParams = useAppSelector(selectAuthParams)

    const setParamsFn = useCallback(
        (params: Partial<ParamsType>) => {
            dispatch(setAuthParams(params))
        },
        [dispatch],
    )

    const param = useCallback(
        (key: ParamsEnum) => authParams[key] ?? null,
        [authParams],
    )

    const clearParams = useCallback(() => {
        dispatch(clearAuthParams())
    }, [dispatch])

    return {
        param,
        setParamsFn,
        clearParams,
    }
}

export default useParams
