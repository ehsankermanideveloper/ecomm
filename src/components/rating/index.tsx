'use client'
import React, { useEffect, useState } from 'react'
import { type Rating } from './type'
import Star from '../icons/star'
import { cn } from '@/lib/utils'

export default function Rating({
    range = 5,
    size = '2rem',
    count,
    setCount,
    error,
    className,
    ...rest
}: Rating) {
    // useEffect(() => {
    //     if (count > 0) onChange(count)
    // }, [count])

    return (
        <div className="flex flex-col justify-end">
            <div className={cn('flex', className)} {...rest}>
                {Array.from({ length: range }).map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        title={`Rate ${index + 1}`}
                        onClick={() => {
                            setCount(index + 1)
                        }}
                    >
                        <Star
                            type={count >= index + 1 ? 'solid2' : 'outline-2'}
                            color={count >= index + 1 ? '#FFC700' : '#fff'}
                            stroke={count >= index + 1 ? '#FFC700' : '#D3D3D3'}
                            size={size}
                        />
                    </button>
                ))}
            </div>
            {error && (
                <span className="mt-2 w-full text-start text-sm text-red-500">
                    {error}
                </span>
            )}
        </div>
    )
}
