import { useQuery } from '@tanstack/react-query'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    query?: string
    lang?: string
}

// Check user exist
export const getMenuItems = ({ query, lang = 'en' }: Props) => {
    return fetch(
        `${apiUrl}/categories?lang=${lang}${query ? '&' + query : ''}`,
        {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        }
    )
}

// export function useMenuData() {
//     let query = ''
//     const data = useQuery({ queryKey: ['getMenuItems'], queryFn:getMenuItems })
//     return data
// }
