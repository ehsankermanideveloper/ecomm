import { cn } from '@/lib/utils'
import React from 'react'

type OptionsCardProps={
    className?:string
}
export default function OptionsCard({className}:OptionsCardProps) {
  return (
    <div className={cn('flex flex-row justify-start gap-6',className)}>
OptionsCard

    </div>
  )
}
