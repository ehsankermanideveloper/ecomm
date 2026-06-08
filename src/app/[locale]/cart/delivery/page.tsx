'use client'

import React from 'react'
import Cart, { StepKey } from '@/components/checkout/cart/Cart'

export default function page() {
  return (
    <Cart step={'delivery' as StepKey} />
  )
}
