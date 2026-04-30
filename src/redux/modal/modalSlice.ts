import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface AddToCartSuccessState {
    open: boolean
    productInstanceId: string | null
}

export interface ModalState {
    isVisible: boolean
    component?: 'auth' | 'logout' | null
    onCloseRedirectUrl: string | null
    addToCartSuccess: AddToCartSuccessState
}

const initialState: ModalState = {
    isVisible: false,
    component: null,
    onCloseRedirectUrl: null,
    addToCartSuccess: {
        open: false,
        productInstanceId: null,
    },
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
        openAddToCartSuccessModal: (state, action: PayloadAction<string>) => {
            state.addToCartSuccess = {
                open: true,
                productInstanceId: action.payload,
            }
        },
        closeAddToCartSuccessModal: (state) => {
            state.addToCartSuccess = {
                open: false,
                productInstanceId: null,
            }
        },
    },
})
export const selectModalState = (state: { modal: ModalState }) => state.modal

export const selectAddToCartSuccessModal = (state: { modal: ModalState }) =>
    state.modal.addToCartSuccess

export const {
    showModal,
    hideModal,
    openAddToCartSuccessModal,
    closeAddToCartSuccessModal,
} = modalSlice.actions

export default modalSlice.reducer
