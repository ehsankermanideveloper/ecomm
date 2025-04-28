'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'
import moment from 'moment-jalaali'

import { Calendar, Locale } from '@amir04lm26/react-modern-calendar-date-picker'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import 'react-modern-calendar-datepicker/lib/DatePicker.css'
import { calendarDari, calendarEN, calendarPS } from './CustomCalendarLocal'
import { useParams } from 'next/navigation'

interface EditBirthDateFormProps {
    handleClose?: () => void
}

interface IFormInput {
    day: string
    year: string
    month: string
}

const EditBirthDateForm: FC<EditBirthDateFormProps> = ({ handleClose }) => {
    const { locale } = useParams()
    const t = useTranslations()
    const { updateUserData, refetch: refetchUserData, userData } = useUserData()

    const [date, setDate] = useState<string>()

    const { handleSubmit } = useForm<IFormInput>({
        defaultValues: {},
    })

    const calendarLocale = useMemo(() => {
        switch (locale) {
            case 'fa-AF':
                return calendarDari
            case 'ps':
                return calendarPS
            default:
                return calendarEN
        }
    }, [locale])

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

    const isJalaali =
        calendarLocale === calendarDari || calendarLocale === calendarPS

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
                    locale={calendarLocale as Locale}
                    // calendarTodayClassName="calendarToday"
                    calendarSelectedDayClassName="!bg-green-500 text-white"
                    maximumDate={{
                        year: isJalaali
                            ? Number(moment(new Date()).format('jYYYY')) - 13
                            : moment(new Date()).year() - 13,
                        month: isJalaali
                            ? Number(moment(new Date()).format('jMM'))
                            : moment(new Date()).month() + 1,
                        day: isJalaali
                            ? Number(moment(new Date()).format('jDD'))
                            : moment(new Date()).date(),
                    }}
                    value={
                        date
                            ? {
                                  year: isJalaali
                                      ? moment(date).jYear()
                                      : moment(date).year(),
                                  month: isJalaali
                                      ? moment(date).jMonth() + 1
                                      : moment(date).month() + 1,
                                  day: isJalaali
                                      ? moment(date).jDate()
                                      : moment(date).date(),
                              }
                            : {
                                  year: isJalaali
                                      ? Number(
                                            moment(new Date()).format('jYYYY')
                                        ) - 15
                                      : moment(new Date()).year() - 15,
                                  month: isJalaali
                                      ? Number(moment(new Date()).format('jMM'))
                                      : moment(new Date()).month() + 1,
                                  day: isJalaali
                                      ? Number(moment(new Date()).format('jDD'))
                                      : moment(new Date()).date(),
                              }
                    }
                    onChange={(e) => {
                        if (e)
                            setDate(
                                isJalaali
                                    ? moment(
                                          `${e?.year}-${e?.month}-${e?.day}`,
                                          'jYYYY-jM-jD'
                                      ).format('YYYY-MM-DD')
                                    : moment(
                                          `${e?.year}-${e?.month}-${e?.day}`,
                                          'YYYY-M-D'
                                      ).format('YYYY-MM-DD')
                            )
                    }}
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
