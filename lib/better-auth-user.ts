import { MongoClient, ObjectId, Db } from 'mongodb'
import type { Filter } from 'mongodb'

// Better Auth User Interface (matches Better Auth's user schema)
export interface BetterAuthUser {
  _id: ObjectId
  id: string
  name: string
  email: string
  phone?: string
  image?: string
  role: 'customer' | 'admin' | 'technician'
  emailVerified: boolean
  createdAt: Date
  updatedAt: Date
}

// Helper class to work with Better Auth users
export class BetterAuthUserService {
  private client: MongoClient | null = null
  private db: Db | null = null

  async connect() {
    if (!this.client) {
      this.client = new MongoClient(process.env.MONGODB_URI!)
      await this.client.connect()
      this.db = this.client.db()
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.close()
      this.client = null
      this.db = null
    }
  }

  getCollection() {
    if (!this.db) {
      throw new Error('Database not connected')
    }
    return this.db.collection<BetterAuthUser>('user')
  }

  async findUsers(
    filter: Filter<BetterAuthUser>,
    options: {
      skip?: number
      limit?: number
      sort?: Record<string, 1 | -1>
    } = {}
  ) {
    await this.connect()
    const collection = this.getCollection()
    
    return collection
      .find(filter)
      .sort(options.sort || { createdAt: -1 })
      .skip(options.skip || 0)
      .limit(options.limit || 50)
      .toArray()
  }

  async countUsers(filter: Filter<BetterAuthUser>) {
    await this.connect()
    const collection = this.getCollection()
    return collection.countDocuments(filter)
  }

  async findUserById(id: string) {
    await this.connect()
    const collection = this.getCollection()
    return collection.findOne({ _id: new ObjectId(id) })
  }

  async updateUserRole(id: string, role: 'customer' | 'admin' | 'technician') {
    await this.connect()
    const collection = this.getCollection()
    
    return collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { role, updatedAt: new Date() } },
      { returnDocument: 'after' }
    )
  }
}

// Export singleton instance
export const betterAuthUserService = new BetterAuthUserService()
