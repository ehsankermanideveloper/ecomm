import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (fileId: string) => {
    return await fetchWithAuth('/storages/upload-file', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: fileId,
    }).then((r) => r.json())
}
