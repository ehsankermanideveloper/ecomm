'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'

import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
// @ts-ignore
import 'react-modern-calendar-datepicker/lib/DatePicker.css'

import { Label } from '@/components/ui/label'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { UserAgeRangeEnum } from '@/queries/auth'

interface EditAgeRangeFormProps {
    handleClose?: () => void
}

interface IFormInput {
    day: string
    year: string
    month: string
}

const EditAgeRangeForm: FC<EditAgeRangeFormProps> = ({ handleClose }) => {
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    const { updateUserData, refetch: refetchUserData, userData } = useUserData()

    const [ageRange, setAgeRange] = useState<string>()

    const { handleSubmit } = useForm<IFormInput>({
        shouldFocusError: false,
        defaultValues: {},
    })

    useEffect(() => {
        if (userData?.ageRange) setAgeRange(userData?.ageRange)
    }, [userData?.ageRange])

    const onSubmit: SubmitHandler<IFormInput> = async () => {
        updateUserData({ ageRange })
        handleClose && handleClose()
        refetchUserData && refetchUserData()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="z-20 flex h-fit flex-col gap-6 max-md:h-full md:max-w-md"
        >
            {isDesktop && (
                <div>
                    <p className="text-lg font-semibold text-grayscale-950">
                        {userData?.ageRange
                            ? t('edit-age-range')
                            : t('add-age-range')}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t('age-range-info')}
                    </p>
                </div>
            )}

            <div className="space-y-1">
                <Label>{t('your-age-range')}</Label>

                <div className="flex flex-wrap gap-2">
                    {Object.values(UserAgeRangeEnum).map((v) => (
                        <Button
                            key={v}
                            className={cn(
                                '!h-auto rounded-full !px-3 !py-1 text-sm',
                                ageRange === v
                                    ? 'border-primary-200 text-primary-500'
                                    : 'bg-grayscale-50 text-grayscale-950'
                            )}
                            variant={'outline'}
                            type="button"
                            onClick={() => setAgeRange(v)}
                        >
                            {v?.replace('_', ` ${t('to')} `)}
                        </Button>
                    ))}
                </div>
            </div>

            <Button
                disabled={!ageRange}
                type="submit"
                variant="default"
                className="w-full rounded-xl max-md:mt-auto"
            >
                {t('save-information')}
            </Button>
        </form>
    )
}
export default EditAgeRangeForm
