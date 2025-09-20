"use client";

import Link from 'next/link'
import { useEffect } from 'react'

export default function NotFound() {
  // Force dynamic rendering
  useEffect(() => {}, []);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Not Found</h2>
        <p className="mb-4">Could not find requested resource</p>
        <Link href="/" className="text-blue-500 hover:underline">
          Return Home
        </Link>
      </div>
    </div>
  )
}
