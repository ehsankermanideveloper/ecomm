import { useQuery } from '@tanstack/react-query'
import getWidgetsData from './getWidgetsData'

export default function useWidgets() {
    const { data, error } = useQuery({
        queryKey: ['widgets'],
        queryFn: async () => await getWidgetsData(),
        // initialData
    })

    return { data, error }
}
