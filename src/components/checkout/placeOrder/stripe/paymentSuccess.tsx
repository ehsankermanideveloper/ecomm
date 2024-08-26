'use client'
import { Link } from "@/navigation";

export default function PaymentSuccess() {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div>
          <h1 className="text-4xl font-bold text-green-500">Payment Successful!</h1>
          <p>Your payment was completed successfully. Thank you for your purchase!</p>
          <Link href="/" className="mt-4 inline-block text-blue-500 underline">Go back to home</Link>
        </div>
      </div>
    );
  }
  