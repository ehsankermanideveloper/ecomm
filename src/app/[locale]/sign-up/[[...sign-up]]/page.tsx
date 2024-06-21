'use client'
import { SignUp, useSignUp } from '@clerk/nextjs'
import React from 'react'

export default function Page() {
    const { isLoaded, signUp, setActive } = useSignUp()
    if (!isLoaded) return null
    return (
        <div className="flex h-screen flex-col items-center justify-center">
            <SignUp />
            <div>The current sign-up attempt status is {signUp.status}.</div>
        </div>
    )
}
