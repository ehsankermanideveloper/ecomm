'use client'
import { cn } from '@/lib/utils'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import SelectLanguage from '@/components/selectLanguage'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useTranslations } from 'next-intl'
import useUserData from '@/queries/user/useUserData'
import { ThemeEnum } from '@/queries/user/getUserData'

interface ISetting {
    className?: string
}

export const Setting: FC<ISetting> = ({ className }) => {
    const t = useTranslations()
    const { updateUserData, userData } = useUserData()

    const defaultTheme = userData?.theme ?? ThemeEnum.SYSTEM

    const changeTheme = (theme: ThemeEnum) => {
        updateUserData({ theme })
    }

    return (
        <SectionDivider
            title={t('setting')}
            className={cn('grid gap-4 max-md:bg-white max-md:rounded-2xl max-md:p-4', className)}
        >
            <div className="flex items-center gap-4">
                <span className="text-grayscale-700">
                    {t('select-language')}
                </span>
                <SelectLanguage
                    variant="primary"
                    isFlag={false}
                    className="h-9 w-52"
                />
            </div>
            <div className="flex items-center gap-4">
                <span className="text-grayscale-700">{t('show-default')}</span>
                <RadioGroup
                    className="flex items-center gap-6 rtl:flex-row-reverse"
                    defaultValue={defaultTheme}
                    onValueChange={changeTheme}
                >
                    <Label className="flex items-center gap-2">
                        <RadioGroupItem value="light" />
                        {t('light')}
                    </Label>
                    <Label className="flex items-center gap-2">
                        <RadioGroupItem value="dark" />
                        {t('dark')}
                    </Label>
                    <Label className="flex items-center gap-2">
                        <RadioGroupItem value="system" />
                        {t('system')}
                    </Label>
                </RadioGroup>
            </div>
        </SectionDivider>
    )
}
