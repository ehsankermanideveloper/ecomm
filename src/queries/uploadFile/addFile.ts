import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (formData: FormData) => {
    return await fetchWithAuth('/v1/storages/upload-file', {
        method: 'POST',
        body: formData,
    }).then((r) => r.json())
}
