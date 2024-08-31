import api from "@/lib/api"


type Props = {
    refreshToken: string
}

export const logoutUser = async ({refreshToken}: Props) => {

    
    
    return refreshToken && await api(`/auth/logout?token=${refreshToken}`)
}
