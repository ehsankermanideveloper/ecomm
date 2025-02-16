import { useMutation, useQuery } from '@tanstack/react-query'
import { FormattedPrice, Response } from '../types'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { toast } from 'react-toastify'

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

export enum TicketStatusEnum {
    NEW = 'NEW',
    RESPOND = 'RESPOND',
    IN_PROGRESS = 'IN_PROGRESS',
    CLOSED = 'CLOSED',
}
export type ProductReference = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string
    productId: string
    categoryId: string
    brandId: string
    storeId: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    amount: number
    price: number
    formattedPrice: FormattedPrice
    priceUpdatedAt: null
    keywords: string
    instanceKey: string
    description: Record<string, unknown> // More specific than {}
    status: number
    salesCount: number
}

// Define OrderReference type
export type OrderReference = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string
    statusId: string
    userId: string
    cartId: string
    shippedAt: string
    deliveredAt: string
    trackingCode: string
    orderCode: string
    instanceStatusType: number
}

export type Reference = null | ProductReference | OrderReference

export type Ticket = {
    id: string
    createdat: string
    title: string
    refid: string
    reftype: string
    status: string
    creatorid: string
    priority: string
    createdby: string
    assignee: {
        id: string
        email: string
        firstName: string
        lastName: string
        phone: string
        serialId: string
    }
    creator: {
        id: string
        email: string
        firstName: string
        lastName: string
        phone: string
        serialId: string
    }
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

const createTicketAPI = async (
    data: CreateTicketRequestType
): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/ticket`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return response.json()
}

export const useTicketingData = () => {
    const { data: tickets, refetch } = useQuery({
        queryKey: ['tickets'],
        refetchInterval: 10000,
        queryFn: async (): Promise<Response<Ticket[]>> => {
            const response = await fetchWithAuth(
                `/ticket?size=${100}&offset=${0}`
            )
            return await response.json()
        },
    })

    const createTicket = useMutation({
        mutationFn: createTicketAPI,
        onSuccess: async (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
            refetch()
        },
        onError: (error: any) => {
            toast.error('Something went wrong!')
        },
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
            fetchWithAuth(`/ticket/${ticketId}/message/customer`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            }).then(() => refetch()),
    })
    return { createMessage, messages }
}
