import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface TicketState {
    isVisible: boolean
    refId?: string
    refSubject?: string
    refType: TicketTypeEnum
    title?: string
}

const initialState: TicketState = {
    isVisible: false,
    refId: undefined,
    refSubject: undefined,
    refType: TicketTypeEnum.OTHER,
    title: undefined,
}

const ticketSlice = createSlice({
    name: 'ticket',
    initialState,
    reducers: {
        showTicket: (state, action: PayloadAction<Partial<TicketState>>) => {
            state.isVisible = true
            state.refId = action.payload?.refId
            state.refSubject = action.payload?.refSubject
            state.refType = action.payload?.refType ?? TicketTypeEnum.OTHER
            state.title = action.payload?.title
        },
        hideTicket: (state) => {
            state.isVisible = false
            state.refId = undefined
            state.refSubject = undefined
            state.refType = TicketTypeEnum.OTHER
            state.title = undefined
        },
    },
})
export const selectTicketState = (state: { ticket: TicketState }) =>
    state.ticket

export const { showTicket, hideTicket } = ticketSlice.actions

export default ticketSlice.reducer
