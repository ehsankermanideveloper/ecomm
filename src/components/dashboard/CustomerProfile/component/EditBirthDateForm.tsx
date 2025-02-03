'use client'

import { DateType } from '@/_types/date'
import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'

import { Calendar } from '@amir04lm26/react-modern-calendar-date-picker'
import { format, parse } from 'date-fns'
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

    const [date, setDate] = useState<DateType>()

    const { handleSubmit } = useForm<IFormInput>({
        defaultValues: {},
    })

    useEffect(() => {
        if (userData?.birthDate)
            setDate({
                day: new Date(userData?.birthDate).getDate(),
                month: new Date(userData?.birthDate).getMonth(),
                year: new Date(userData?.birthDate).getFullYear(),
            })
    }, [userData?.birthDate])

    const today = new Date()
    const minYears = new Date()
    const maxYears = new Date()
    minYears.setFullYear(today.getFullYear() - 100)
    maxYears.setFullYear(today.getFullYear() - 6)
    const maxDate: DateType = {
        day: maxYears.getDate(),
        month: maxYears.getMonth(),
        year: maxYears.getFullYear(),
    }
    const minDate: DateType = {
        day: minYears.getDate(),
        month: minYears.getMonth(),
        year: minYears.getFullYear(),
    }

    const onSubmit: SubmitHandler<IFormInput> = async () => {
        updateUserData({
            birthDate: format(
                parse(
                    `${date?.year}-${date?.month}-${date?.day}`,
                    'y-m-d',
                    new Date()
                ),
                'yyyy-mm-dd'
            ),
        })
        handleClose && handleClose()
        refetchUserData && refetchUserData()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex h-fit flex-col gap-6 md:max-w-md"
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
                <Calendar
                    calendarTodayClassName="calendarToday"
                    calendarSelectedDayClassName="calendarSelectedDay"
                    value={
                        date
                            ? {
                                  year: date.year!,
                                  month: date.month!,
                                  day: date.day!,
                              }
                            : null
                    }
                    onChange={(e) => {
                        if (e) setDate(e)
                    }}
                    // minimumDate={minDate}
                    maximumDate={maxDate}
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
