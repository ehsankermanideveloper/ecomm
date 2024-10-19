import { useRouter } from '@/navigation'
import { useUserData } from '@/queries/user/getUserData'
import { logout as logoutUser } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'

export const useLogout =  () => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const { refetchUserData } = useUserData()

    const queryClient = useQueryClient()
    const logout = async () => {
        await dispatch(logoutUser())
        refetchUserData()
        queryClient.removeQueries({
            queryKey: ['get-favorite'],
            type: 'active',
        })

        router.push('/')
    }
    return { logout }
}
