'use client'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { More } from 'iconsax-react'
import { Fragment, ReactNode, useState } from 'react'

export type OptionButtonType = {
    title: ReactNode
    action: () => void
}

type Props = {
    options: OptionButtonType[]
    divider?: boolean
    button?: ReactNode
    className?: string
    position?: 'end' | 'start' | 'center'
}

export default function OptionButton({
    options,
    divider,
    button,
    className,
    position = 'end',
}: Props) {
    const [open, setOpen] = useState(false)

    return (
        options?.length > 0 && (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        onClick={(e) => {
                            e.stopPropagation() // جلوگیری از بسته شدن سریع
                            setOpen((prev) => !prev)
                        }}
                    >
                        {button ?? (
                            <Button variant="ghost">
                                <More size="1.2rem" className="rotate-90" />
                            </Button>
                        )}
                    </button>
                </PopoverTrigger>
                {open && (
                    <PopoverContent
                        align={position}
                        className={cn('w-[10.5rem] p-1', className)}
                    >
                        <div className="grid">
                            {options?.map((option, index) => (
                                <Fragment key={`option-button-${index}`}>
                                    <Button
                                        className="justify-start font-normal"
                                        variant="ghost"
                                        onClick={() => {
                                            option?.action()
                                            setOpen(false)
                                        }}
                                    >
                                        {option?.title}
                                    </Button>
                                    {divider && <hr />}
                                </Fragment>
                            ))}
                        </div>
                    </PopoverContent>
                )}
            </Popover>
        )
    )
}
