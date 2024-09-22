import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (formData: FormData) => {
    const { accessToken } = await getSession()
    return await api('/storages/upload-file', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
    })
}
