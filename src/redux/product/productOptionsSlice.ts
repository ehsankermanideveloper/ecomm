import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ProductOptionsState {
    optionField: (string | null)[]
    optionValue: (string | null)[]
    error: (string | null)[]
}

const initialState: ProductOptionsState = {
    optionField: [],
    optionValue: [],
    error: [],
}

const productOptionsState = createSlice({
    name: 'ProductOptions',
    initialState,
    reducers: {
        clearOptions: (state) => {
            state.optionField = []
            state.optionValue = []
            state.error = []
        },
        setError: (
            state,
            action: PayloadAction<{ index: number; message: string }>
        ) => {
            const { index, message } = action.payload
            if (state.error.length <= index) {
                state.error.length = index + 1
            }
            state.error[index] = message
        },
        setOption: (
            state,
            action: PayloadAction<{
                index: number
                value: string | null
                name: string
            }>
        ) => {
            const { index, name, value } = action.payload
            if (state.optionField.length <= index) {
                state.optionField.length = index + 1
            }
            if (state.optionValue.length <= index) {
                state.optionValue.length = index + 1
            }
            if (state.error.length <= index) {
                state.error.length = index + 1
            }
            state.error[index] = null
            state.optionField[index] = name
            state.optionValue[index] = value
        },
    },
})

export const { setOption, clearOptions, setError } = productOptionsState.actions
export default productOptionsState.reducer
