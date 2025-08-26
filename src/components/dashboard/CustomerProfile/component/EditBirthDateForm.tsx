'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'

import CustomCalendar from '@/components/customCalendar'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import 'react-modern-calendar-datepicker/lib/DatePicker.css'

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

    const [date, setDate] = useState<string>()

    const { handleSubmit } = useForm<IFormInput>({
        defaultValues: {},
    })

    useEffect(() => {
        if (userData?.birthDate) setDate(userData.birthDate)
    }, [userData?.birthDate])

    const today = new Date()
    const minYears = new Date()
    const maxYears = new Date()
    minYears.setFullYear(today.getFullYear() - 100)
    maxYears.setFullYear(today.getFullYear() - 6)

    const onSubmit: SubmitHandler<IFormInput> = async () => {
        updateUserData({
            birthDate: date,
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
                    date={date}
                    setDate={setDate}
                    minAge={80}
                    maxAge={73}
                    // calendarTodayClassName="calendarToday"
                    calendarSelectedDayClassName="!bg-green-500 text-white"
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
