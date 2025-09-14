import {
    keepPreviousData,
    useInfiniteQuery,
    useMutation,
    useQuery,
} from '@tanstack/react-query'
import { FormattedPrice, Response } from '../types'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { toast } from 'react-toastify'

export type TicketCreator = {
    firstName: string
    lastName: string
    phone: string
    email: string
    avatarUrl: string | null
    serialId: string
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
    description: Record<string, unknown>
    status: number
    salesCount: number
}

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

export type TicketList = {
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
    author: TicketCreator
    files: MessageFile[]
}

export enum TicketTypeEnum {
    PRODUCT = 'PRODUCT',
    ORDER = 'ORDER',
    BULK_ORDER = 'BULK_ORDER',
    OTHER = 'OTHER',
}
export type CreateTicketRequestType = {
    message: string
    fileIds: string[]
    title: string
    refId?: string
    refType?: TicketTypeEnum
}

export type Ticket =
    | {
          id: string
          createdAt: string
          title: string
          refId: string
          refType: TicketTypeEnum.PRODUCT
          status: string
          userId: string
          user: TicketCreator
          reference: ProductReference
      }
    | {
          id: string
          createdAt: string
          title: string
          refId: string
          refType: TicketTypeEnum.ORDER
          status: string
          userId: string
          user: TicketCreator
          reference: OrderReference
      }
    | {
          id: string
          createdAt?: string
          title?: string
          refId?: string
          refType?: TicketTypeEnum.OTHER
          status?: string
          userId?: string
          user: TicketCreator
          reference: null
      }

const createTicketAPI = async (
    data: CreateTicketRequestType
): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/v1/ticket`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return response.json()
}

export const useTicketingData = (q?: string) => {
    const { data: tickets, refetch } = useQuery({
        queryKey: ['tickets', q],
        refetchOnMount: false,
        refetchInterval: 10000,
        queryFn: async (): Promise<Response<TicketList[]>> => {
            const response = await fetchWithAuth(
                `/v1/ticket?size=${100}&offset=${0}${q ? '&q=' + q : ''}`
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
    // const { data, refetch } = useQuery({
    //     queryKey: ['messages', ticketId],
    //     refetchInterval: 5000,
    //     queryFn: async (): Promise<Response<Message[]>> => {
    //         const response = await fetchWithAuth(
    //             `/v1/ticket/${ticketId}/messages?offset=0&size=20`
    //         )
    //         return await response.json()
    //     },
    // })

    const size = 10
    const messages = useInfiniteQuery({
        queryKey: ['messages', ticketId],

        queryFn: async ({ pageParam }): Promise<Response<Message[]>> => {
            const response = await fetchWithAuth(
                `/v1/ticket/${ticketId}/messages?size=${size}&offset=${pageParam}`
            )
            return await response.json()
        },
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 10,
        placeholderData: keepPreviousData,
        refetchOnMount: false,
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const { currentPage, total } = lastPage?.pagination || {
                currentPage: 0,
                total: 10,
            }

            if (currentPage + 1 < total / size) {
                return currentPage + 1
            } else {
                return undefined
            }
        },
        getPreviousPageParam: (firstPage) => {
            const { currentPage } = firstPage.pagination || {}
            return currentPage && currentPage > 0
                ? (currentPage - 1) * size
                : undefined
        },
    })

    const createMessage = useMutation({
        mutationFn: async (data: CreateMessageRequestType) =>
            fetchWithAuth(`/v1/ticket/${ticketId}/message/customer`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            }).then(() => messages?.refetch()),
    })
    return { createMessage, messages }
}
