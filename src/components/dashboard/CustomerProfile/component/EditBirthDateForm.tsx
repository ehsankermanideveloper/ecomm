'use client'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import useLocale from '@/hooks/useLocale'
import useUserData from '@/queries/user/useUserData'
import { format } from 'date-fns'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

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
    const { locale } = useLocale()
    const { updateUserData, refetchUserData } = useUserData()
    const [openCalendar, setOpenCalendar] = useState<boolean>(false)
    const [date, setDate] = useState<Date>()

    const {
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {},
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        const birthDate = date ? format(date, 'yyyy-MM-dd') : ''
        updateUserData({ birthDate })
        handleClose && handleClose()
        refetchUserData && refetchUserData()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 md:max-w-md"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('birthday-your')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>

            <Calendar
                className="mx-auto rounded-2xl border border-grayscale-300 bg-white"
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
            />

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
