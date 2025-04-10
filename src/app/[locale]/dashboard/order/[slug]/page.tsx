import React from 'react'

export default function OrderSlug() {
    const Orders = React.lazy(() => import('./_Orders'))

    return <Orders />
}
