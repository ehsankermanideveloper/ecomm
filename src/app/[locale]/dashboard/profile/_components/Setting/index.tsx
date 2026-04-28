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
import useResponsive from '@/lib/useResponsive'

interface ISetting {
    className?: string
}

export const Setting: FC<ISetting> = ({ className }) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { updateUserData, userData } = useUserData()

    const defaultTheme = userData?.theme ?? ThemeEnum.SYSTEM

    const changeTheme = (theme: ThemeEnum) => {
        updateUserData({ theme })
    }

    return (
        <SectionDivider
            title={t('preferences')}
            className={cn(
                'grid gap-4 max-md:rounded-2xl max-md:bg-white max-md:p-4',
                className
            )}
        >
            <div className="flex items-center gap-4 max-md:flex-col max-md:items-start max-md:justify-start max-md:gap-4">
                <span className="text-grayscale-700">
                    {t('select-language')}
                </span>
                <SelectLanguage
                    variant={isDesktop ? 'primary' : 'tertiary'}
                    isFlag={false}
                    className="h-9 w-52"
                />
            </div>
            {/* <div className="flex max-md:flex-col max-md:items-start max-md:justify-start max-md:gap-2 items-center gap-4">
                <span className="text-grayscale-700">{t('show-default')}</span>
                <RadioGroup
                    className="flex items-center gap-6 rtl:flex-row-reverse max-md:grid max-md:gap-4"
                    defaultValue={defaultTheme}
                    onValueChange={changeTheme}
                >
                    <Label className="flex items-center gap-2 max-md:rtl:flex-row-reverse">
                        <RadioGroupItem value="light" />
                        {t('light')}
                    </Label>
                    <Label className="flex items-center gap-2 max-md:rtl:flex-row-reverse">
                        <RadioGroupItem value="dark" />
                        {t('dark')}
                    </Label>
                    <Label className="flex items-center gap-2 max-md:rtl:flex-row-reverse">
                        <RadioGroupItem value="system" />
                        {t('system')}
                    </Label>
                </RadioGroup>
            </div> */}
        </SectionDivider>
    )
}
