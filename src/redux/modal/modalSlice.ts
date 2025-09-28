import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ModalState {
    isVisible: boolean
    component?: 'auth' | 'logout' | null
    onCloseRedirectUrl: string | null
}

const initialState: ModalState = {
    isVisible: false,
    component: null,
    onCloseRedirectUrl: null,
}

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        showModal: (state, action: PayloadAction<Partial<ModalState>>) => {
            state.isVisible = true
            state.component = action.payload?.component
            if (action?.payload?.onCloseRedirectUrl)
                state.onCloseRedirectUrl = action.payload?.onCloseRedirectUrl
        },
        hideModal: (state) => {
            state.isVisible = false
            state.component = null
            state.onCloseRedirectUrl = null
        },
    },
})
export const selectModalState = (state: { modal: ModalState }) => state.modal

export const { showModal, hideModal } = modalSlice.actions

export default modalSlice.reducer
