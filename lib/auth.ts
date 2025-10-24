import NextAuth from "next-auth"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import { MongoClient } from "mongodb"
import CredentialsProvider from "next-auth/providers/credentials"
import twilio from "twilio"

const client = new MongoClient(process.env.MONGODB_URI!)
const clientPromise = client.connect()

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
)

interface PhoneCredentials {
  phone: string
  otp?: string
  action?: "send-otp" | "verify-otp"
}

// Store OTPs temporarily (in production, use Redis or database)
const otpStore = new Map<string, { otp: string; expires: number }>()

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    CredentialsProvider({
      id: "phone",
      name: "Phone Number",
      credentials: {
        phone: { label: "Phone Number", type: "tel", placeholder: "+1234567890" },
        otp: { label: "OTP", type: "text", placeholder: "123456" },
        action: { label: "Action", type: "hidden" }
      },
      async authorize(credentials) {
        const { phone, otp, action } = credentials as PhoneCredentials

        if (!phone) {
          throw new Error("Phone number is required")
        }

        // Normalize phone number
        const normalizedPhone = phone.replace(/\D/g, "")
        
        if (action === "send-otp") {
          // Generate 6-digit OTP
          const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString()
          
          try {
            // Send OTP via Twilio
            await twilioClient.messages.create({
              body: `Your Computer Repair Shop verification code is: ${generatedOtp}`,
              from: process.env.TWILIO_PHONE_NUMBER!,
              to: phone
            })

            // Store OTP with 5-minute expiry
            otpStore.set(normalizedPhone, {
              otp: generatedOtp,
              expires: Date.now() + 5 * 60 * 1000
            })

            // Return special response for OTP sent
            return { id: "otp-sent", phone: normalizedPhone }
          } catch (error) {
            console.error("Failed to send OTP:", error)
            throw new Error("Failed to send OTP")
          }
        }

        if (action === "verify-otp") {
          if (!otp) {
            throw new Error("OTP is required")
          }

          const storedOtp = otpStore.get(normalizedPhone)
          
          if (!storedOtp) {
            throw new Error("OTP not found or expired")
          }

          if (Date.now() > storedOtp.expires) {
            otpStore.delete(normalizedPhone)
            throw new Error("OTP has expired")
          }

          if (storedOtp.otp !== otp) {
            throw new Error("Invalid OTP")
          }

          // OTP verified, clean up
          otpStore.delete(normalizedPhone)

          // Get or create user
          const db = (await clientPromise).db()
          let user = await db.collection("users").findOne({ phone: normalizedPhone })

          if (!user) {
            // Create new user
            const newUser = {
              phone: normalizedPhone,
              createdAt: new Date(),
              role: "customer", // Default role
              profile: {
                name: "",
                email: ""
              }
            }
            
            const result = await db.collection("users").insertOne(newUser)
            user = { ...newUser, _id: result.insertedId }
          }

          return {
            id: user._id.toString(),
            phone: user.phone,
            name: user.profile?.name || "",
            email: user.profile?.email || "",
            role: user.role || "customer"
          }
        }

        throw new Error("Invalid action")
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.phone = user.phone
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as string
        session.user.phone = token.phone as string
      }
      return session
    }
  },
  pages: {
    signIn: "/auth/sign-in",
    signUp: "/auth/sign-up"
  },
  session: {
    strategy: "jwt"
  }
})