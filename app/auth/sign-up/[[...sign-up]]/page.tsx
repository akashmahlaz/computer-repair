"use client"

import { PhoneAuth } from "@/components/phone-auth"
import { useRouter } from "next/navigation"

export default function SignUpPage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push("/") // Redirect to home after successful registration
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <PhoneAuth onSuccess={handleSuccess} />
      </div>
    </div>
  )
}
