import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const initialState = {
    type: 'light',
}

export const slice = createSlice({
    name: 'themeColor',
    initialState,
    reducers: {
        changer: (state, action: PayloadAction<string>) => {
            state.type = action.payload
        },
    },
})

export const { changer } = slice.actions

export default slice.reducer
