import { useQuery } from '@tanstack/react-query'
import getWidgetsData from './getWidgetsData'
import { useParams } from 'next/navigation'

export default function useWidgets() {
    const { locale } = useParams()
    const { data, error } = useQuery({
        queryKey: ['widgets'],
        queryFn: async () => await getWidgetsData({ locale: locale as string }),
        // initialData
    })

    return { data, error }
}
