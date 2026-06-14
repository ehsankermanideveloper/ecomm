'use client'

import { useTranslations } from 'next-intl'

/** Letters (Unicode); optional single spaces between letter groups. */
const PERSON_NAME_PATTERN = /^[\p{L}]+(?: [\p{L}]+)*$/u

export type PersonNameValidationFailure =
    | 'invalid-whitespace'
    | 'invalid-characters'

export type PersonNameValidationMessages = {
    invalidCharacters: string
    invalidWhitespace: string
}

const failureToMessageKey: Record<
    PersonNameValidationFailure,
    keyof PersonNameValidationMessages
> = {
    'invalid-whitespace': 'invalidWhitespace',
    'invalid-characters': 'invalidCharacters',
}

export function getPersonNameValidationFailure(
    value: string
): PersonNameValidationFailure | null {
    if (value !== value.trim() || /\s{2,}/.test(value)) {
        return 'invalid-whitespace'
    }
    if (!PERSON_NAME_PATTERN.test(value)) {
        return /[^\p{L}\s]/u.test(value)
            ? 'invalid-characters'
            : 'invalid-whitespace'
    }
    return null
}

/** react-hook-form validate — use `required` separately for empty values. */
export function validatePersonName(
    value: string | undefined,
    messages: PersonNameValidationMessages
): true | string {
    if (value == null || value === '') return true
    if (value.trim() === '') return messages.invalidWhitespace

    const failure = getPersonNameValidationFailure(value)
    return failure ? messages[failureToMessageKey[failure]] : true
}

export function usePersonNameValidationMessages(): PersonNameValidationMessages {
    const t = useTranslations()
    return {
        invalidCharacters: t('person-name-invalid-characters'),
        invalidWhitespace: t('person-name-invalid-whitespace'),
    }
}
