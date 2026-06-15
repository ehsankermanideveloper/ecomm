'use client'
import React from 'react'
import Address from './_components/addressPage'
import { StepKey } from '@/components/checkout/cart/Cart';

export default function page() {
    return <Address step={'address' as StepKey} />
}
