'use client'
import type { ReactNode } from 'react'

interface InfoRowProps {
    icon: ReactNode
    label: string
    value?: string
}

export default function InfoRow({ icon, label, value }: InfoRowProps) {
    return (
        <div className="mb-4 flex w-full items-start gap-2">
            <span>{icon}</span>
            <div className="flex flex-col gap-2 text-grayscale-950">
                <span className="text-sm font-medium text-grayscale-700">
                    {label}
                </span>
                <span className="text-start text-lg font-semibold" dir="ltr">
                    {value}
                </span>
            </div>
        </div>
    )
}
