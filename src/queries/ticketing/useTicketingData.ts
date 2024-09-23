import { useMutation, useQuery } from '@tanstack/react-query'
import { Response } from '../types'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export type TicketUser = {
    firstName: string
    lastName: string
    phone: string
    email: string
    avatarUrl: string | null
}

export enum AuthorTypeEnum {
    SUPPORTER = 'SUPPORTER',
    USER = 'USER',
}

export type Ticket = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string | null
    title: string
    refId: string
    refType: string
    status: string
    userId: string
    user: TicketUser
}

export type MessageFile = {
    url: string
    fileId: string
}

export type Message = {
    id: string
    createdAt: string
    message: string
    ticketId: string
    authorId: string
    authorType: AuthorTypeEnum
    author: TicketUser
    files: MessageFile[]
}

export enum TicketTypeEnum {
    PRODUCT = 'PRODUCT',
    ORDER = 'ORDER',
    OTHER = 'OTHER',
}
export type CreateTicketRequestType = {
    message: string
    fileIds: string[]
    title: string
    refId: string
    refType: TicketTypeEnum
}

export const useTicketingData = () => {
    const { data: tickets, refetch } = useQuery({
        queryKey: ['tickets'],
        refetchInterval: 10000,
        queryFn: async (): Promise<Response<Ticket[]>> => {
            const response = await fetchWithAuth(
                `/ticket/by-role/customer?size=${100}&offset=${0}`
            )
            return await response.json()
        },
    })

    const createTicket = useMutation({
        mutationFn: async (data: CreateTicketRequestType) =>
            fetchWithAuth(`/ticket`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            }).then(() => refetch()),
    })

    return { tickets, createTicket }
}

export type CreateMessageRequestType = {
    message: string
    fileIds: string[]
}

export const useMessages = (ticketId: string) => {
    const { data, refetch } = useQuery({
        queryKey: ['messages', ticketId],
        refetchInterval: 5000,
        queryFn: async (): Promise<Response<Message[]>> => {
            const response = await fetchWithAuth(`/ticket/${ticketId}/messages`)
            return await response.json()
        },
    })

    const messages = data?.result ?? []

    const createMessage = useMutation({
        mutationFn: async (data: CreateMessageRequestType) =>
            fetchWithAuth(`/ticket/${ticketId}/message`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            }).then(() => refetch()),
    })
    return { createMessage, messages }
}
