import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (transactionCode: string) => {
    const { accessToken } = await getSession()

    const headers = { Authorization: `Bearer ${accessToken}` }

    return await api(`/orders/cancel/${transactionCode}`, {
        method: 'DELETE',
        headers,
    })
}
