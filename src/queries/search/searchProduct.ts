import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Props = { q: string; offset?: number; size?: string }

export default async ({ q, offset, size }: Props) => {
    return fetchWithAuth(
        `/search/global?offset=${offset ?? 0}&size=${size ?? 20}&${q}`,
        {}
    ).then((r) => r.json())
}
