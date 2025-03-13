'use client'
import { Button } from '@/components/ui/button'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { More } from 'iconsax-react'
import { Fragment, ReactNode, useRef, useState } from 'react'
import { useOnClickOutside } from 'usehooks-ts'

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
    const [open, isOpen] = useState(false)
    const content = useRef<HTMLDivElement>(null)

    useOnClickOutside(content, () => {
        isOpen(false)
    })
    return (
        options?.length > 0 && (
            <Popover open={open}>
                <PopoverTrigger asChild onClick={() => isOpen(!open)}>
                    {button ?? (
                        <Button variant="ghost">
                            <More size="1.2rem" className="rotate-90" />
                        </Button>
                    )}
                </PopoverTrigger>
                <PopoverContent
                    ref={content}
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
                                        isOpen(false)
                                    }}
                                >
                                    {option?.title}
                                </Button>
                                {divider && <hr />}
                            </Fragment>
                        ))}
                    </div>
                </PopoverContent>
            </Popover>
        )
    )
}
