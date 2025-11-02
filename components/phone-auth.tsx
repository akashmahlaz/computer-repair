"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Loader2, Phone } from "lucide-react"
import Link from "next/link"
import toast from "react-hot-toast"

interface PhoneAuthProps {
  className?: string
  onSuccess?: () => void
  mode?: "signin" | "signup"
}

export function PhoneAuth({ className, onSuccess, mode = "signin" }: PhoneAuthProps) {
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [loading, setLoading] = useState(false)

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!phone.trim()) {
      toast.error("Please enter your phone number")
      return
    }

    setLoading(true)
    
    try {
      const result = await signIn("phone", {
        phone: phone.trim(),
        action: "send-otp",
        redirect: false,
      })

      if (result?.error) {
        toast.error(result.error)
      } else {
        toast.success("OTP sent to your phone!")
        setStep("otp")
      }
    } catch (error) {
      toast.error("Failed to send OTP. Please try again.")
      console.error("Send OTP error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!otp || otp.length !== 6) {
      toast.error("Please enter the 6-digit OTP")
      return
    }

    setLoading(true)
    
    try {
      const result = await signIn("phone", {
        phone: phone.trim(),
        otp: otp.trim(),
        action: "verify-otp",
        redirect: false,
      })

      if (result?.error) {
        toast.error(result.error)
      } else if (result?.ok) {
        toast.success("Successfully signed in!")
        onSuccess?.()
      }
    } catch (error) {
      toast.error("Invalid OTP. Please try again.")
      console.error("Verify OTP error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleBackToPhone = () => {
    setStep("phone")
    setOtp("")
  }

  const handleResendOTP = async () => {
    setOtp("")
    setLoading(true)
    
    try {
      const result = await signIn("phone", {
        phone: phone.trim(),
        action: "send-otp",
        redirect: false,
      })

      if (result?.error) {
        toast.error(result.error)
      } else {
        toast.success("OTP sent to your phone!")
      }
    } catch (error) {
      toast.error("Failed to send OTP. Please try again.")
      console.error("Resend OTP error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className={className}>
      <CardHeader className="text-center space-y-4">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <Phone className="h-6 w-6 text-primary" />
        </div>
        <div className="space-y-2">
          <CardTitle className="text-2xl">
            {mode === "signup" ? "Create Account" : "Sign In"}
          </CardTitle>
          <CardDescription>
            {step === "phone" 
              ? "Enter your phone number to get started" 
              : `We sent a 6-digit code to ${phone}`
            }
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === "phone" ? (
          <form onSubmit={handleSendOTP} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="text-center"
              />
              <p className="text-xs text-muted-foreground text-center">
                Enter your phone number with country code
              </p>
            </div>
            <Button type="submit" className="w-full" disabled={loading} size="lg">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Verification Code
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="otp" className="text-center block">Verification Code</Label>
              <div className="flex justify-center">
                <InputOTP 
                  maxLength={6} 
                  value={otp}
                  onChange={setOtp}
                  id="otp" 
                  required
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Enter the 6-digit code sent to your phone
              </p>
            </div>
            
            <Button type="submit" className="w-full" disabled={loading} size="lg">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Verify & {mode === "signup" ? "Create Account" : "Sign In"}
            </Button>

            <div className="flex justify-between text-sm">
              <button
                type="button"
                onClick={handleBackToPhone}
                className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
              >
                ← Change phone number
              </button>
              <button
                type="button"
                onClick={handleResendOTP}
                className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
                disabled={loading}
              >
                Resend code
              </button>
            </div>
          </form>
        )}

        <div className="text-center text-sm text-muted-foreground">
          {mode === "signup" ? (
            <p>
              Already have an account?{" "}
              <Link href="/auth/sign-in" className="text-primary hover:underline">
                Sign in
              </Link>
            </p>
          ) : (
            <p>
              Don&apos;t have an account?{" "}
              <Link href="/auth/sign-up" className="text-primary hover:underline">
                Sign up
              </Link>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}