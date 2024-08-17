'use client'
import { Children } from '@/_types'
import React, {
    createContext,
    Dispatch,
    SetStateAction,
    useContext,
    useState,
} from 'react'

type ValueProps = {
    featureID?: string
    setFeatureID?: Dispatch<SetStateAction<string>>
}

const ctx = createContext(null)

export const productCtx = (): ValueProps => useContext(ctx)

export default function ProductContext({ children }: Children) {
    const [featureID, setFeatureID] = useState<string>('')
    return (
        <ctx.Provider
            value={{
                featureID,
                setFeatureID,
            }}
        >
            {children}
        </ctx.Provider>
    )
}
