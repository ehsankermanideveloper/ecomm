'use client'

import { TypeOfAction, UserAgeRangeEnum } from '@/queries/auth'
import { FormType } from '@/components/auth/AuthModal'
import { InputType } from '@/components/auth/VerifyEmailOrMobile'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'

export type AuthParamsType = {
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
    password?: string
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
    password = 'password',
}

type AuthParamsState = Partial<Record<ParamsEnum, string>>

const initialState: AuthParamsState = {}

const authParamsSlice = createSlice({
    name: 'authParams',
    initialState,
    reducers: {
        setAuthParams(
            state,
            action: PayloadAction<Partial<AuthParamsType>>,
        ) {
            Object.entries(action.payload).forEach(([key, value]) => {
                if (value === undefined || value === null) {
                    delete state[key as ParamsEnum]
                    return
                }

                state[key as ParamsEnum] = String(value)
            })
        },
        clearAuthParams: () => initialState,
    },
})

export const { setAuthParams, clearAuthParams } = authParamsSlice.actions

export const selectAuthParams = (state: RootState) => state.authParams

export default authParamsSlice.reducer
