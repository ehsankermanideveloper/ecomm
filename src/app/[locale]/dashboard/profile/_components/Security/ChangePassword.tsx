"use client"
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface IChangePassword {
    className?: string
}

export const ChangePassword: FC<IChangePassword> = ({ className }) => {
    const t = useTranslations()
    return (
        <div className={cn('flex items-end justify-between', className)}>
            <div className="text-grayscale-700">
                <strong className="text-grayscale-900 font-semibold">
                {t('password')}
                    
                    </strong>
                <p>
                  {t('security-description')}
                    </p>
            </div>
            <Button type="button" size={'sm'} variant={'secondary'}>
            {t('Set-a-Password')}
            </Button>
        </div>
    )
}
