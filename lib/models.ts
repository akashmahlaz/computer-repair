import mongoose, { Document, Schema } from "mongoose"

// User Model
export interface IUser extends Document {
  _id: string
  phone: string
  profile: {
    name: string
    email?: string
    avatar?: string
  }
  role: "customer" | "admin" | "technician"
  addresses: Array<{
    type: string
    street: string
    city: string
    state: string
    zipCode: string
    isDefault: boolean
  }>
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<IUser>({
  phone: { type: String, required: true, unique: true },
  profile: {
    name: { type: String, required: true },
    email: { type: String },
    avatar: { type: String }
  },
  role: { 
    type: String, 
    enum: ["customer", "admin", "technician"], 
    default: "customer" 
  },
  addresses: [{
    type: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    isDefault: { type: Boolean, default: false }
  }]
}, { 
  timestamps: true,
  collection: 'user' // Force singular collection name to match Better Auth
})

// Product Model
export interface IProductVariant {
  _id?: string
  name: string
  sku: string
  price: number
  comparePrice?: number
  stock: number
  images?: string[]
  attributes?: Record<string, string>
  status: "active" | "inactive" | "out-of-stock"
}

export interface IProduct extends Document {
  _id: string
  name: string
  slug: string
  description: string
  brand: string
  category: string
  subcategory?: string
  price: number
  comparePrice?: number
  stock: number
  sku?: string
  images: string[]
  videos?: string[]  // Video URLs (YouTube, Vimeo, or direct links)
  specifications: Record<string, string>
  features: string[]
  tags: string[]
  hasVariants: boolean
  defaultVariant?: string
  variants: IProductVariant[]
  rating?: number
  reviewCount?: number
  status: "active" | "inactive" | "discontinued"
  featured: boolean
  trending: boolean
  freeShipping: boolean
  shippingCost: number
  seo: {
    slug: string
    title?: string
    description?: string
    keywords?: string[]
  }
  createdAt: Date
  updatedAt: Date
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
   subcategory: { type: String },
  price: { type: Number, required: true },
  comparePrice: { type: Number },
  stock: { type: Number, required: true, default: 0 },
  sku: { type: String },
  images: [{ type: String }],
  videos: [{ type: String }],
  specifications: { type: Map, of: String, default: {} },
  features: [{ type: String }],
  tags: [{ type: String }],
  hasVariants: { type: Boolean, default: false },
  defaultVariant: { type: String },
  variants: [
    {
      name: { type: String, required: true },
      sku: { type: String, required: true },
      price: { type: Number, required: true },
      comparePrice: { type: Number },
      stock: { type: Number, required: true, default: 0 },
      images: [{ type: String }],
      attributes: { type: Map, of: String, default: {} },
      status: {
        type: String,
        enum: ["active", "inactive", "out-of-stock"],
        default: "active",
      },
    },
  ],
  rating: { type: Number, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ["active", "inactive", "discontinued"], 
    default: "active" 
  },
  featured: { type: Boolean, default: false },
  trending: { type: Boolean, default: false },
  freeShipping: { type: Boolean, default: false },
  shippingCost: { type: Number, default: 50 },
  seo: {
    slug: { type: String, required: true, unique: true },
    title: { type: String },
    description: { type: String },
    keywords: [{ type: String }]
  }
}, { timestamps: true })

// Cart Item Model
export interface ICartItem {
  productId: string
  quantity: number
  price: number
}

// Order Model
export interface IOrder extends Document {
  _id: string
  orderNumber: string
  userId: string
  items: Array<{
    productId: string
    name: string
    price: number
    quantity: number
    image?: string
  }>
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  fulfillmentStatus?: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentMethod?: string
  payment?: {
    razorpayOrderId?: string
    razorpayPaymentId?: string
    razorpaySignature?: string
    paidAt?: Date
  }
  shippingAddress: {
    name: string
    phone: string
    street: string
    city: string
    state: string
    zipCode: string
  }
  billingAddress?: {
    name: string
    phone: string
    street: string
    city: string
    state: string
    zipCode: string
  }
  trackingNumber?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const orderSchema = new Schema<IOrder>({
  orderNumber: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  items: [{
    productId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String }
  }],
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  shipping: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"], 
    default: "pending" 
  },
  paymentStatus: { 
    type: String, 
    enum: ["pending", "paid", "failed", "refunded"], 
    default: "pending" 
  },
  fulfillmentStatus: {
    type: String,
    enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending"
  },
  paymentMethod: { type: String },
  payment: {
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    paidAt: { type: Date }
  },
  shippingAddress: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true }
  },
  billingAddress: {
    name: { type: String },
    phone: { type: String },
    street: { type: String },
    city: { type: String },
    state: { type: String },
    zipCode: { type: String }
  },
  trackingNumber: { type: String },
  notes: { type: String }
}, { timestamps: true })

// Repair Request Model
export interface IRepairRequest extends Document {
  _id: string
  ticketNumber: string
  repairNumber: string // Alias for ticketNumber for frontend compatibility
  userId: string
  deviceType: string
  brand: string
  deviceModel: string
  issueDescription: string
  images?: string[]
  status: "pending" | "received" | "diagnosed" | "approved" | "waiting-approval" | "in-progress" | "completed" | "delivered" | "cancelled"
  urgency?: "low" | "medium" | "high" | "urgent"
  priority: "low" | "medium" | "high" | "urgent"
  assignedTechnician?: string
  estimatedCost?: number
  actualCost?: number
  diagnosis?: string
  workPerformed?: string
  partsUsed?: Array<{
    name: string
    cost: number
    quantity: number
  }>
  dateReceived: Date
  estimatedCompletion?: Date
  actualCompletion?: Date
  customerNotes?: string
  technicianNotes?: string
  createdAt: Date
  updatedAt: Date
}

const repairRequestSchema = new Schema<IRepairRequest>({
  ticketNumber: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  deviceType: { type: String, required: true },
  brand: { type: String, required: true },
  deviceModel: { type: String, required: true },
  issueDescription: { type: String, required: true },
  images: [{ type: String }],
  status: { 
    type: String, 
    enum: ["pending", "received", "diagnosed", "approved", "waiting-approval", "in-progress", "completed", "delivered", "cancelled"], 
    default: "pending" 
  },
  urgency: {
    type: String,
    enum: ["low", "medium", "high", "urgent"]
  },
  priority: { 
    type: String, 
    enum: ["low", "medium", "high", "urgent"], 
    default: "medium" 
  },
  assignedTechnician: { type: String },
  estimatedCost: { type: Number },
  actualCost: { type: Number },
  diagnosis: { type: String },
  workPerformed: { type: String },
  partsUsed: [{
    name: { type: String, required: true },
    cost: { type: Number, required: true },
    quantity: { type: Number, required: true, default: 1 }
  }],
  dateReceived: { type: Date, default: Date.now },
  estimatedCompletion: { type: Date },
  actualCompletion: { type: Date },
  customerNotes: { type: String },
  technicianNotes: { type: String }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

// Virtual field for frontend compatibility
repairRequestSchema.virtual('repairNumber').get(function() {
  return this.ticketNumber
})

// Category Model
export interface ICategory extends Document {
  _id: string
  name: string
  slug: string
  description?: string
  parent?: string
  image?: string
  status: "active" | "inactive"
  order: number
  createdAt: Date
  updatedAt: Date
}

const categorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  parent: { type: String },
  image: { type: String },
  status: { 
    type: String, 
    enum: ["active", "inactive"], 
    default: "active" 
  },
  order: { type: Number, default: 0 }
}, { timestamps: true })

// Brand Model
export interface IBrand extends Document {
  _id: string
  name: string
  slug: string
  logo?: string
  description?: string
  status: "active" | "inactive"
  order: number
  createdAt: Date
  updatedAt: Date
}

const brandSchema = new Schema<IBrand>({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  logo: { type: String },
  description: { type: String },
  status: { 
    type: String, 
    enum: ["active", "inactive"], 
    default: "active" 
  },
  order: { type: Number, default: 0 }
}, { timestamps: true })

// Settings Model
export interface ISettings extends Document {
  _id: string
  currency: string
  currencySymbol: string
  timezone: string
  language: string
  taxRate: number
  taxLabel: string
  freeShippingThreshold: number
  paymentGateways: Array<{
    name: string
    provider: "razorpay" | "stripe" | "paypal" | "phonepe" | "cod"
    keyId?: string
    keySecret?: string
    enabled: boolean
    status: "active" | "inactive"
  }>
  shippingProviders: Array<{
    name: string
    provider: string
    enabled: boolean
    codEnabled: boolean
  }>
  updatedAt: Date
}

const settingsSchema = new Schema<ISettings>({
  currency: { type: String, default: "INR" },
  currencySymbol: { type: String, default: "₹" },
  timezone: { type: String, default: "Asia/Kolkata" },
  language: { type: String, default: "en" },
  taxRate: { type: Number, default: 18 },
  taxLabel: { type: String, default: "GST" },
  freeShippingThreshold: { type: Number, default: 5000 },
  paymentGateways: [{
    name: { type: String, required: true },
    provider: { 
      type: String, 
      enum: ["razorpay", "stripe", "paypal", "phonepe", "cod"],
      required: true 
    },
    keyId: { type: String },
    keySecret: { type: String },
    enabled: { type: Boolean, default: false },
    status: { 
      type: String, 
      enum: ["active", "inactive"],
      default: "inactive" 
    }
  }],
  shippingProviders: [{
    name: { type: String, required: true },
    provider: { type: String, required: true },
    enabled: { type: Boolean, default: false },
    codEnabled: { type: Boolean, default: false }
  }]
}, { timestamps: true })

// Export models
export const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema)
export const Product = mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema)
export const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema)

// Force delete cached RepairRequest model to pick up schema changes
if (mongoose.models.RepairRequest) {
  delete mongoose.models.RepairRequest
}
export const RepairRequest = mongoose.model<IRepairRequest>("RepairRequest", repairRequestSchema)

export const Category = mongoose.models.Category || mongoose.model<ICategory>("Category", categorySchema)
export const Brand = mongoose.models.Brand || mongoose.model<IBrand>("Brand", brandSchema)
export const Settings = mongoose.models.Settings || mongoose.model<ISettings>('Settings', settingsSchema)
