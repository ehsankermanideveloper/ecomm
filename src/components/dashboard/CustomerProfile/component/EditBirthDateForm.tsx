'use client'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/form/select/SelectWithActionButton'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { FormControl, FormItem, FormLabel } from '@/components/ui/form'
import useLocale from '@/hooks/useLocale'
import { createDaysArray, monthsArray, yearsArray } from '@/lib/CreateDaysArray'
import { cn } from '@/lib/utils'
import useUserData from '@/queries/user/useUserData'
import { format, getDate, getMonth, getYear, parseISO, set } from 'date-fns'
import { on } from 'events'
import { CalendarIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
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
    const { updateUserData, refetchUserData, userData } = useUserData()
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
