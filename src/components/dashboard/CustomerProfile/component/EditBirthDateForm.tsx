'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'

import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { format } from 'date-fns'
// @ts-ignore
import 'react-modern-calendar-datepicker/lib/DatePicker.css'

import { CalendarLocale } from '@/components/form/datePicker/CalendarLocale'
import FaEnDatePicker from '@/components/form/datePicker/DariDatePicker'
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
    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13

    const { handleSubmit } = useForm<IFormInput>({
        shouldFocusError: false,
        defaultValues: {},
    })

    useEffect(() => {
        if (userData?.birthDate)
            setDate(format(userData?.birthDate, 'yyyy-MM-dd'))
    }, [userData?.birthDate])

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

            <input
                style={{ opacity: '0%', width: 'full', height: '0px' }}
                autoFocus
            />
            <div className="m-auto mb-[300px] flex w-full flex-row items-center justify-center">
                {userData?.birthDate && (
                    <FaEnDatePicker
                        label={t('select-date-of-birth')}
                        lang={(locale as keyof CalendarLocale) ?? 'fa-AF'}
                        onChange={(e) => setDate(e)}
                        value={date}
                        maxDate={`${maxAge}-12-31`}
                        minDate={`${minAge}-01-01`}
                    />
                )}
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
