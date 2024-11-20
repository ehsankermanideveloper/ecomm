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
import useLocale from '@/hooks/useLocale'
import { createDaysArray, monthsArray, yearsArray } from '@/lib/CreateDaysArray'
import useUserData from '@/queries/user/useUserData'
import { format, getDate, getMonth, getYear, parseISO, set } from 'date-fns'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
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

    const {
        handleSubmit,
        setValue,
        getValues,
        watch,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {},
    })

    useEffect(() => {
        if (userData?.birthDate) {
            const date = parseISO(userData?.birthDate)
            setValue('day', String(getDate(date)))
            setValue('month', String(getMonth(date) + 1))
            setValue('year', String(getYear(date)))
        }
    }, [userData])

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        const date = set(new Date(), {
            year: Number(data.year),
            month: Number(data.month) - 1,
            date: Number(data.day),
        })
        const birthDate = format(date, 'yyyy-MM-dd')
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

            <div className="grid grid-cols-3 gap-5">
                <Select
                    defaultValue={watch('day')}
                    onValueChange={(e) => setValue('day', e)}
                    dir={locale?.direction}
                >
                    <SelectTrigger
                        label={t('day')}
                        className="w-full"
                        error={errors?.day?.message}
                    >
                        <SelectValue placeholder={t('select-day')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>{t('day')}</SelectLabel>
                            {createDaysArray({ year: 2010, month: 1 }).map(
                                (day) => (
                                    <SelectItem key={day} value={String(day)}>
                                        {day}
                                    </SelectItem>
                                )
                            )}
                        </SelectGroup>
                    </SelectContent>
                </Select>

                <Select
                    onValueChange={(e) => setValue('month', e)}
                    defaultValue={watch('month')}
                    dir={locale?.direction}
                >
                    <SelectTrigger
                        label={t('month')}
                        className="w-full"
                        error={errors?.month?.message}
                    >
                        <SelectValue placeholder={t('select-month')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>{t('month')}</SelectLabel>
                            {monthsArray.map((month) => (
                                <SelectItem key={month} value={String(month)}>
                                    {month}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>

                <Select
                    defaultValue={watch('year')}
                    onValueChange={(e) => setValue('year', e)}
                    dir={locale?.direction}
                >
                    <SelectTrigger
                        label={t('year')}
                        className="w-full"
                        error={errors?.year?.message}
                    >
                        <SelectValue placeholder={t('select-year')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>{t('year')}</SelectLabel>
                            {yearsArray().map((year) => (
                                <SelectItem key={year} value={String(year)}>
                                    {year}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <div>
                <Button
                    onClick={() => {
                        console.log('click')
                    }}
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
