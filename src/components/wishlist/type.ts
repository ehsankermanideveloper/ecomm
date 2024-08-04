export type WishlistHeaderProps = {
    success: boolean
    result: {
        id: string
        name: string
        subName: string
        seller: { name: string; id: string }
        pic: string
        properties: {
            id: string
            key: string
            value: string
        }[]
        price: {
            final_price: {
                __typename: string
                currency: string
                value: string
            }
            regular_price: {
                __typename: string
                currency: string
                value: string
            }
            discount: {
                __typename: 'ProductDiscount'
                amount_off: number
                percent_off: number
            }
            fixed_product_taxes: []
        }
        count: number
    }[]
    pagination: { total: number }
}
