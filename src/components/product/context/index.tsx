'use client'
import { Children } from '@/_types'
import React, { createContext, Dispatch, SetStateAction, useState } from 'react'

type ValueProps = {
    featureID?: string
    setFeatureID?: Dispatch<SetStateAction<string>>
    optionField?: string
    setOptionField?: Dispatch<SetStateAction<string>>
    optionValue?: string
    setOptionValue?: Dispatch<SetStateAction<string>>
}

export const productCtx = createContext<ValueProps>(null)

export default function ProductContext({ children }: Children) {
    // const [featureID, setFeatureID] = useState<string>('')
    const [optionField, setOptionField] = useState<string>()
    const [optionValue, setOptionValue] = useState<string>()
    return (
        <productCtx.Provider
            value={{
                // featureID,
                // setFeatureID,
                optionField,
                setOptionField,
                optionValue,
                setOptionValue,
            }}
        >
            {children}
        </productCtx.Provider>
    )
}
