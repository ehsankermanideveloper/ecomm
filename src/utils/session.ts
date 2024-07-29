// utils/session.ts
import Cookies from 'js-cookie';

export const setSession = (accessToken: string, refreshToken: string) => {
    Cookies.set('accessToken', accessToken, { expires: 7, path: '/' });
    Cookies.set('refreshToken', refreshToken, { expires: 7, path: '/' });
};

export const getSession = () => {
    const accessToken = Cookies.get('accessToken');
    const refreshToken = Cookies.get('refreshToken');
    return { accessToken, refreshToken };
};

export const clearSession = () => {
    Cookies.remove('accessToken', { path: '/' });
    Cookies.remove('refreshToken', { path: '/' });
};
