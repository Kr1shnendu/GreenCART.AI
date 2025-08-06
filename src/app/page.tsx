'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const router = useRouter()

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true)
      // TODO: Trigger backend API for subscription

      setTimeout(() => {
        router.push('/u')
      }, 500)
    }
  }

  return (
      <section className="flex flex-col items-center justify-center flex-1 px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join the Green Movement</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-300 max-w-md">
          Subscribe to get updates on eco-friendly products, sustainable choices, and earn Green Coins for every action.
        </p>

        {!subscribed ? (
          <div className="w-full max-w-lg flex flex-col gap-4 items-center">
            <input
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-md border border-gray-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSubscribe}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-md transition"
            >
              Subscribe
            </button>
          </div>
        ) : (
          <div className="text-green-600 font-semibold mt-4">
            ✅ Subscribed! Check your inbox for Green updates.
          </div>
        )}
      </section>
  )
}
