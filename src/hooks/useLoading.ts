'use client'
import { setLoading as setLoadingState } from '@/redux/loading/loadingSlice'
import { useDispatch } from 'react-redux'

export default function useLoading() {
    const dispatch = useDispatch()
    const setLoading = (value: boolean) => dispatch(setLoadingState(value))
    return { setLoading }
}
