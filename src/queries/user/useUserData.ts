import { useMutation } from '@tanstack/react-query'

import { useEffect } from 'react'

import { getUserDataInit, updateUserDataAPI } from './getUserData'

import { InitUserDataType } from '@/_types/user'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'react-toastify'

export default function useUserData() {
    const [userData, setUserData] = useState<InitUserDataType>()

    const {
        data,
        refetch: refetchUserData,
        isLoading,
    } = useQuery({
        queryKey: ['userDataLarge'],
        queryFn: getUserDataInit,
    })

    useEffect(() => {
        if (data?.success) setUserData(data?.result)
        else setUserData(undefined)
    }, [data])

    const { mutate: updateUserData } = useMutation({
        mutationFn: updateUserDataAPI,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
            refetchUserData()
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    return {
        userData,
        refetchUserData,
        updateUserData,
        isLoading,
    }
}
