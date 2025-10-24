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
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { toast } from "react-hot-toast"
import { Loader2 } from "lucide-react"

interface PhoneAuthProps {
  className?: string
  onSuccess?: () => void
}

export function PhoneAuth({ className, onSuccess }: PhoneAuthProps) {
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
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">
          {step === "phone" ? "Sign in with Phone" : "Verify Your Phone"}
        </CardTitle>
        <CardDescription>
          {step === "phone" 
            ? "Enter your phone number to get started" 
            : `We sent a 6-digit code to ${phone}`
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === "phone" ? (
          <form onSubmit={handleSendOTP} className="space-y-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <FieldDescription>
                  Enter your phone number with country code
                </FieldDescription>
              </Field>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Send OTP
              </Button>
            </FieldGroup>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="otp">Verification Code</FieldLabel>
                <InputOTP 
                  maxLength={6} 
                  value={otp}
                  onChange={setOtp}
                  id="otp" 
                  required
                >
                  <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                <FieldDescription>
                  Enter the 6-digit code sent to your phone
                </FieldDescription>
              </Field>
              <div className="space-y-2">
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Verify & Sign In
                </Button>
                <div className="flex justify-between text-sm">
                  <button
                    type="button"
                    onClick={handleBackToPhone}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    ← Change phone number
                  </button>
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="text-muted-foreground hover:text-foreground"
                    disabled={loading}
                  >
                    Resend code
                  </button>
                </div>
              </div>
            </FieldGroup>
          </form>
        )}
      </CardContent>
    </Card>
  )
}