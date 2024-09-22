import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (fileId: string) => {
    const { accessToken } = await getSession()
    return await api('/storages/upload-file', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
        body: fileId,
    })
}
