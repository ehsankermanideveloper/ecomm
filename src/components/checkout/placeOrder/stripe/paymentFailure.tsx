'use client'
import { Link } from '@/navigation'

export default function PaymentFailure() {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div>
                <h1 className="text-4xl font-bold text-red-500">
                    Payment Failed!
                </h1>
                <p>
                    Something went wrong with your payment. Please try again or
                    contact support.
                </p>
                <Link
                    href="/checkout/gateway"
                    className="mt-4 inline-block text-blue-500 underline"
                >
                    Try again
                </Link>
            </div>
        </div>
    )
}
