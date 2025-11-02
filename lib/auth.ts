import NextAuth from "next-auth"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import { MongoClient } from "mongodb"
import Google from "next-auth/providers/google"

const client = new MongoClient(process.env.MONGODB_URI!)
const clientPromise = client.connect()

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    })
  ],
  callbacks: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async jwt({ token, user }: any) {
      if (user) {
        token.role = user.role || "customer"
        token.userId = user.id
      }
      return token
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async session({ session, token }: any) {
      if (token && session.user) {
        session.user.id = token.userId
        session.user.role = token.role
      }
      return session
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async signIn({ user, account }: any) {
      if (account?.provider === "google" && user.email) {
        const db = (await clientPromise).db()
        const existingUser = await db.collection("users").findOne({ email: user.email })
        
        if (!existingUser) {
          await db.collection("users").updateOne(
            { email: user.email },
            { 
              $set: { 
                role: "customer",
                createdAt: new Date(),
                updatedAt: new Date()
              } 
            },
            { upsert: true }
          )
        }
      }
      return true
    }
  },
  pages: {
    signIn: "/auth/sign-in"
  },
  session: {
    strategy: "jwt"
  }
})