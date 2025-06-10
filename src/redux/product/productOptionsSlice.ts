import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ProductOptionsState {
    optionField: (string | null)[]
    optionValue: (string | null)[]
}

const initialState: ProductOptionsState = {
    optionField: [],
    optionValue: [],
}

const productOptionsState = createSlice({
    name: 'ProductOptions',
    initialState,
    reducers: {
        clearOptions: (state) => {
            state.optionField = []
            state.optionValue = []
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
            state.optionField[index] = name
            state.optionValue[index] = value
        },
    },
})

export const { setOption,clearOptions } = productOptionsState.actions
export default productOptionsState.reducer
