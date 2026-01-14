import { cn } from '@/lib/utils'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import SelectLanguage from '@/components/selectLanguage'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

interface ISetting {
    className?: string
}

export const Setting: FC<ISetting> = ({ className }) => {
    return (
        <SectionDivider title="ترجیحات" className={cn('grid gap-4', className)}>
            <div className="flex items-center gap-4">
               <span className='text-grayscale-700'> انتخاب زبان</span>
                <SelectLanguage
                    variant="primary"
                    isFlag={false}
                    className="w-52 h-9"
                />
            </div>
            <div className="flex items-center gap-4">
                <span className='text-grayscale-700'>نمایش پیش‌فرض</span>
                <RadioGroup
                    className="flex items-center gap-6 rtl:flex-row-reverse"
                    name="theme"
                >
                    <Label className="flex items-center gap-2">
                        <RadioGroupItem value="light" />
                        روشن
                    </Label>
                    <Label className="flex items-center gap-2">
                        <RadioGroupItem value="dark" />
                        تیره
                    </Label>
                    <Label className="flex items-center gap-2">
                        <RadioGroupItem value="system" />
                        سیستم
                    </Label>
                </RadioGroup>
            </div>
        </SectionDivider>
    )
}
