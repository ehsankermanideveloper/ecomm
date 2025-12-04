'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'

import CustomCalendar from '@/components/customCalendar'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
// @ts-ignore
import 'react-modern-calendar-datepicker/lib/DatePicker.css'
import { format } from 'date-fns'
import { SelectedValue } from 'react-day-picker'

interface EditBirthDateFormProps {
    handleClose?: () => void
}

interface IFormInput {
    day: string
    year: string
    month: string
}

const EditBirthDateForm: FC<EditBirthDateFormProps> = ({ handleClose }) => {
    const t = useTranslations()
    const { updateUserData, refetch: refetchUserData, userData } = useUserData()

    const [date, setDate] = useState<SelectedValue<{ mode: 'single' }>>()
    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13

    const { handleSubmit } = useForm<IFormInput>({
        defaultValues: {},
    })

    useEffect(() => {
        if (userData?.birthDate) setDate(new Date(userData?.birthDate))
    }, [userData?.birthDate])

    const onSubmit: SubmitHandler<IFormInput> = async () => {
        updateUserData({
            birthDate: date?.toISOString(),
        })
        handleClose && handleClose()
        refetchUserData && refetchUserData()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="z-20 flex h-fit flex-col gap-6 md:max-w-md"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('birthday-your')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>

            <div className="m-auto flex flex-row items-center justify-center">
                <CustomCalendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    minAge={minAge}
                    maxAge={maxAge}
                />
            </div>

            <div>
                <Button
                    disabled={!date}
                    type="submit"
                    variant="default"
                    className="rounded-xl"
                >
                    {t('save-information')}
                </Button>
            </div>
        </form>
    )
}
export default EditBirthDateForm
