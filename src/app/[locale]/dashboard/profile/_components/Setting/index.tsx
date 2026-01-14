"use client"
import { cn } from '@/lib/utils'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import SelectLanguage from '@/components/selectLanguage'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useTranslations } from 'next-intl'

interface ISetting {
    className?: string
}

export const Setting: FC<ISetting> = ({ className }) => {
    const t = useTranslations()
    return (
        <SectionDivider title={t('setting')} className={cn('grid gap-4', className)}>
            <div className="flex items-center gap-4">
               <span className='text-grayscale-700'>{t('select-language')}</span>
                <SelectLanguage
                    variant="primary"
                    isFlag={false}
                    className="w-52 h-9"
                />
            </div>
            <div className="flex items-center gap-4">
                <span className='text-grayscale-700'>
                    {t('show-default')}
                </span>
                <RadioGroup
                    className="flex items-center gap-6 rtl:flex-row-reverse"
                    name="theme"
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
