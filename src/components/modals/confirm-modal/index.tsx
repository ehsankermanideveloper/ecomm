'use client'

import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

type ConfirmModalProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    icon: ReactNode
    title: ReactNode
    description: ReactNode
    confirmText: ReactNode
    cancelText: ReactNode
    onConfirm: () => void
    isConfirming?: boolean
    className?: string
    confirmButtonClassName?: string
}

export default function ConfirmModal({
    open,
    onOpenChange,
    icon,
    title,
    description,
    confirmText,
    cancelText,
    onConfirm,
    isConfirming = false,
    className,
    confirmButtonClassName,
}: ConfirmModalProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className={cn(
                    'w-[calc(100%-2rem)] max-w-[28rem] rounded-2xl border-none p-0',
                    className
                )}
            >
                <div className="flex flex-col items-start gap-6 p-6">
                    {icon}
                    <div className="flex flex-col gap-2">
                        <p className="text-xl font-semibold text-grayscale-950">
                            {title}
                        </p>
                        <p className="text-base text-grayscale-700">
                            {description}
                        </p>
                    </div>
                    <div className="flex w-full items-center gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            {cancelText}
                        </Button>
                        <Button
                            type="button"
                            loading={isConfirming}
                            textLoading={false}
                            className={cn(
                                'bg-error-600 text-white hover:bg-error-700',
                                confirmButtonClassName
                            )}
                            onClick={onConfirm}
                        >
                            {confirmText}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
