'use client'

import {
    InputPassword,
    type InputWithActionButton,
} from '@/components/form/InputPassword'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'

type PasswordTranslationKey =
    | 'password-required'
    | 'password-character'
    | 'password-include'
    | 'password-special'

export const passwordValidationRules = (
    t: (key: PasswordTranslationKey) => string
) => ({
    required: t('password-required'),
    validate: {
        length: (value: string) =>
            !value ||
            (value.length >= 8 && value.length <= 100) ||
            t('password-character'),
        upperLower: (value: string) =>
            !value ||
            (/[A-Z]/.test(value) && /[a-z]/.test(value)) ||
            t('password-include'),
        numberSpecial: (value: string) =>
            !value ||
            /[0-9]/.test(value) ||
            /[^A-Za-z0-9]/.test(value) ||
            t('password-special'),
    },
})

interface PasswordFieldsProps {
    newPassword: string
    newPasswordProps: InputWithActionButton
    confirmPasswordProps: InputWithActionButton
    newPasswordError?: ReactNode
    confirmPasswordError?: ReactNode
}

const PasswordRule = ({
    isValid,
    children,
}: {
    isValid: boolean
    children: ReactNode
}) => (
    <span
        className={`flex flex-row gap-1 text-sm font-normal ${isValid ? 'text-success-500' : 'text-[#3E5D66]'}`}
    >
        {isValid ? (
            <TickCircle
                variant="Bold"
                className="w-4 overflow-hidden rounded-full text-success-500"
                size="1rem"
            />
        ) : (
            <CloseCircle
                variant="Bold"
                className="w-4 overflow-hidden rounded-full text-error-500"
                size="1rem"
            />
        )}
        {children}
    </span>
)

const PasswordFields = ({
    newPassword,
    newPasswordProps,
    confirmPasswordProps,
    newPasswordError,
    confirmPasswordError,
}: PasswordFieldsProps) => {
    const t = useTranslations()
    const requiredSign = <span className="text-error-500">*</span>
    const passwordLengthValid =
        newPassword.length >= 8 && newPassword.length <= 100
    const passwordUpperLowerValid =
        !!newPassword &&
        /[A-Z]/.test(newPassword) &&
        /[a-z]/.test(newPassword)
    const passwordNumberSpecialValid =
        !!newPassword &&
        (/[0-9]/.test(newPassword) || /[^A-Za-z0-9]/.test(newPassword))

    return (
        <>
            <InputPassword
                disableAutocomplete
                placeholder={t('password-title')}
                label={
                    <>
                        {t('password')}
                        {requiredSign}
                    </>
                }
                {...newPasswordProps}
            />
            {newPassword && (
                <section>
                    <PasswordRule isValid={passwordLengthValid}>
                        8-100 {t('characters')}
                    </PasswordRule>
                    <PasswordRule isValid={passwordUpperLowerValid}>
                        {t('letter-upper-lower')}
                    </PasswordRule>
                    <PasswordRule isValid={passwordNumberSpecialValid}>
                        {t('character-special')}
                    </PasswordRule>
                </section>
            )}

            <InputPassword
                disableAutocomplete
                placeholder={t('password-repeat-placeholder')}
                label={
                    <>
                        {t('password-repeat-label')}
                        {requiredSign}
                    </>
                }
                {...confirmPasswordProps}
            />
            {newPasswordError && (
                <span className="text-red-500">{newPasswordError}</span>
            )}
            {confirmPasswordError && (
                <span className="text-red-500">{confirmPasswordError}</span>
            )}
        </>
    )
}

export default PasswordFields
