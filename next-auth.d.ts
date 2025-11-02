declare module "next-auth" {
  interface User {
    id: string
    phone?: string
    role?: string
  }

  interface Session {
    user: User & {
      id: string
      phone?: string
      role?: string
    }
  }
}