'use client'
import { useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { useEffect, type FC } from 'react'

interface GetInitialDataProps {}

const GetInitialData: FC<GetInitialDataProps> = ({}) => {
    const { refetch } = useUserData()
    const { getData } = useCartActions()
    
    useEffect(() => {
        getData()
        refetch()
    }, [])

    return null
}
export default GetInitialData
