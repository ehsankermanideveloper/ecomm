import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ModalState {
    isVisible: boolean;
    component: React.ReactNode | null;
}

const initialState: ModalState = {
    isVisible: false,
    component: null,
};

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        showModal: (state, action: PayloadAction<React.ReactNode>) => {
            state.isVisible = true;
            state.component = action.payload;
        },
        hideModal: (state) => {
            state.isVisible = false;
            state.component = null;
        },
    },
});
export const selectModalState = (state: { modal: ModalState }) => state.modal;

export const { showModal, hideModal } = modalSlice.actions;

export default modalSlice.reducer;