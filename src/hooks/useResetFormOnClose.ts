'use client'

import { useCallback, useEffect, useRef } from 'react'
import { UseFormReturn } from 'react-hook-form'

/**
 * Hook for resetting a form when a modal closes
 * @param form - The form instance from react-hook-form
 * @param defaultValues - The default values to reset the form to
 * @param open - Whether the modal is open (boolean | undefined)
 * @returns A function to manually reset the form (optional)
 */
export function useResetFormOnClose<T extends Record<string, any>>(
    form: UseFormReturn<T>,
    defaultValues: T,
    open: boolean | undefined
) {
    const defaultValuesRef = useRef(defaultValues)
    const prevOpenRef = useRef(open)

    // Update ref when defaultValues changes
    defaultValuesRef.current = defaultValues

    const resetForm = useCallback(() => {
        form.reset(defaultValuesRef.current)
    }, [form])

    useEffect(() => {
        // Only reset when transitioning from open to closed
        if (prevOpenRef.current === true && open === false) {
            form.reset(defaultValuesRef.current)
        }
        prevOpenRef.current = open
    }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

    return resetForm
}
