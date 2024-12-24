// utils/session.ts
import Cookies from 'js-cookie'

export const setSession = async ({
    accessToken,
    refreshToken,
}: {
    accessToken: string
    refreshToken: string
}) => {
    await Cookies.set('accessToken', accessToken, { expires: 7, path: '/' })
    await Cookies.set('refreshToken', refreshToken, { expires: 7, path: '/' })
}

export const getSession = async (): Promise<{
    accessToken?: string
    refreshToken?: string
}> => {
    const accessToken = await Cookies.get('accessToken')
    const refreshToken = await Cookies.get('refreshToken')

    return { accessToken, refreshToken }
}

export const clearSession = async () => {
    await Cookies.remove('accessToken', { path: '/' })
    await Cookies.remove('refreshToken', { path: '/' })
}
