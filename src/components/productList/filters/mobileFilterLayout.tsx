'use client'

import CustomModal from '@/components/modals/CustomModal'
import { Button } from '@/components/ui/button'
import useFilterQuery from '@/hooks/useFilterQuery'

import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { ReactNode } from 'react'

export interface MobileFilterLayoutProps {
    className?: string
    children: ReactNode
    icon?: ReactNode
    Arrow?: boolean
}

export function MobileFilterLayout({
    className,
    children,
    icon,
}: MobileFilterLayoutProps) {
    const t = useTranslations()
    const title = t('filters')
    const { filters: selectedFilters, numberOfFilters } = useFilterQuery()
    // const keyboardOffset = useKeyboardOffset()

    const { attributes, brands, cityIds } = selectedFilters

    const selectedNumber =
        attributes.length + brands?.length + cityIds.length || 0
    const selected = selectedNumber > 0

    const text = `${t('filters')} (${numberOfFilters})`

    return (
        <CustomModal
            modalName={title}
            triggerClassName="w-fit"
            className="overflow-y-auto pb-28"
            trigger={
                <Button
                    variant="outline"
                    className={cn(
                        'flex w-fit flex-row items-center justify-between gap-1 bg-white px-2 py-1 font-normal',
                        className
                    )}
                    style={
                        selected
                            ? { backgroundColor: '#0B0B0B', color: '#fff' }
                            : {}
                    }
                >
                    {icon && icon}
                    {text}
                </Button>
            }
            component={({ handleClose }) => (
                <div className="flex flex-col">
                    {children}
                    <div
                        className="fixed bottom-0 left-0 right-0 z-[101] w-full bg-white p-4"
                    
                    >
                        <Button
                            className="w-full rounded-[0.75rem] bg-primary-600 text-white"
                            onClick={handleClose}
                        >
                            {t('view-results')}
                        </Button>
                    </div>
                </div>
            )}
        />
    )
}
