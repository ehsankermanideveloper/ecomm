'use client'
import React, { useEffect, useState } from 'react'
import { type Rating } from './type'
import Star from '../icons/star'

export default function Rating({
    range = 5,
    size = '2rem',
    count,
    setCount,
    error,
    ...rest
}: Rating) {
    // useEffect(() => {
    //     if (count > 0) onChange(count)
    // }, [count])

    return (
        <div className="flex flex-col justify-end">
            <div className="flex" {...rest}>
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
                            type={count >= index + 1 ? 'solid' : 'outline'}
                            color={count >= index + 1 ? '#FFC700' : '#B0B0B0'}
                            size={size}
                        />
                    </button>
                ))}
            </div>
            {error && (
                <span className="w-full text-start text-red-500">{error}</span>
            )}
        </div>
    )
}
