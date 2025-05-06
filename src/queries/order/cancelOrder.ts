import api from '@/lib/api'
import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (transactionCode: string) => {
    return await fetchWithAuth(`/v1/orders/cancel/${transactionCode}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((r) => r.json())
}
