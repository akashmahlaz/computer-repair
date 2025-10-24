declare module "next-auth" {
  interface Session {
    user: {
      id: string
      phone: string
      role: string
      name?: string
      email?: string
    }
  }

  interface User {
    id: string
    phone: string
    role: string
    name?: string
    email?: string
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    role: string
    phone: string
  }
}