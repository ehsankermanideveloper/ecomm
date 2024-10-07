import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Params = {
    title: string
    content: string
    rating: number
    positivePoints: string[]
    negativePoints: string[]
    tags: string[]
    isAnonymous: boolean
    gallery: { fileId: string }[]
    productInstanceId: string
}

type Return =
    | {
          success: boolean
          snackbar: {
              type: string
              message: {}
          }
      }
    | {
          success: boolean
          error: {
              code: number
              httpCode: number
              message: {}
          }
          snackbar: {
              type: string
              message: {}
          }
      }
    | {
          success: boolean
          error: {
              code: number
              httpCode: number
              message: {}
          }
          snackbar: {
              type: string
              message: {}
          }
      }

export default async function (params: Params): Promise<Return> {
    return await fetchWithAuth('/reviews', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
    }).then((r) => r.json())
}
