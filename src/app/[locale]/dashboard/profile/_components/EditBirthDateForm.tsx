'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'

import { format } from 'date-fns'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
// @ts-ignore
import 'react-modern-calendar-datepicker/lib/DatePicker.css'

import { CalendarLocale } from '@/components/form/datePicker/CalendarLocale'
import FaEnDatePicker from '@/components/form/datePicker/DariDatePicker'
import { useParams } from 'next/navigation'
import useResponsive from '@/lib/useResponsive'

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
    const { isDesktop } = useResponsive()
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
            className="z-20 flex h-fit flex-col gap-6 md:max-w-md max-md:h-full"
        >
            {isDesktop && (<div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('birthday-your')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>)}

            {/* <Input
                label={t('select-date-of-birth')}
                value={date ? formatDate(date) : ''}
                disabled
            /> */}
           
           
            <div className=" w-full grid grid-cols-1 justify-center">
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
                <input
                style={{ opacity: '0%', width: '100%', height: '0px' }}
                autoFocus
            />
            </div>

           
            <Button
                disabled={!date}
                type="submit"
                variant="default"
                className="w-full rounded-xl max-md:mt-auto"
            >
                {t('save-information')}
            </Button>
        </form>
    )
}
export default EditBirthDateForm
